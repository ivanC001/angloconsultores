<?php

declare(strict_types=1);

$recipient = "directorceldeu@gmail.com";
$sender = "no-reply@angloconsultores.com";

function send_response(int $status_code, string $message): void
{
    http_response_code($status_code);
    header("Content-Type: text/plain; charset=UTF-8");
    echo $message;
    exit;
}

function text_length(string $value): int
{
    return function_exists("mb_strlen") ? mb_strlen($value, "UTF-8") : strlen($value);
}

function clean_text(string $value): string
{
    return str_replace(array("\r", "\n"), array(" ", " "), strip_tags(trim($value)));
}

if (($_SERVER["REQUEST_METHOD"] ?? "") !== "POST") {
    send_response(403, "No se pudo procesar la solicitud.");
}

$host = $_SERVER["HTTP_HOST"] ?? "";
if ($host !== "") {
    $sender_domain = substr(strrchr($sender, "@"), 1);
    if ($sender_domain && strcasecmp($sender_domain, $host) !== 0 && !str_ends_with($host, $sender_domain)) {
        $sender = "no-reply@" . $host;
    }
}

$form_action = trim($_POST["action"] ?? "");
$email = filter_var(trim($_POST["email"] ?? ""), FILTER_SANITIZE_EMAIL);

// Antispam: el campo "website" está oculto para personas; si llega con contenido es un bot.
if (trim((string) ($_POST["website"] ?? "")) !== "") {
    send_response(200, "Gracias. Su solicitud fue recibida.");
}

if ($form_action === "mailchimpsubscribe") {
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        send_response(400, "Ingrese un correo electrónico válido.");
    }

    if (empty($_POST["terms"])) {
        send_response(400, "Debe aceptar los términos y la política de privacidad.");
    }

    $subject = "Nueva suscripción desde el sitio web";
    $email_content = "Tipo de solicitud: Suscripción\n";
    $email_content .= "Email: $email\n";

    if (!empty($_SERVER["HTTP_REFERER"])) {
        $email_content .= "Origen: " . $_SERVER["HTTP_REFERER"] . "\n";
    }

    $email_headers = "From: Anglo Consultores <$sender>\r\n";
    $email_headers .= "Reply-To: <$email>\r\n";
    $email_headers .= "Content-Type: text/plain; charset=UTF-8";

    if (mail($recipient, $subject, $email_content, $email_headers)) {
        send_response(200, "Gracias. Su suscripción fue enviada.");
    }

    send_response(500, "No se pudo enviar la suscripción. Inténtelo nuevamente.");
}

$fullname = clean_text($_POST["fullname"] ?? "");
$subject = clean_text($_POST["subject"] ?? "Nuevo mensaje desde el sitio web");
$message = trim(strip_tags($_POST["message"] ?? ""));

if ($fullname === "" || $message === "" || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    send_response(400, "Complete nombre, correo y mensaje para continuar.");
}

if (empty($_POST["privacy"])) {
    send_response(400, "Debe aceptar la política de privacidad para enviar el mensaje.");
}

if (text_length($fullname) > 120 || text_length($subject) > 160 || text_length($message) > 4000) {
    send_response(400, "El mensaje es demasiado largo. Resúmalo e inténtelo nuevamente.");
}

$email_subject = $subject !== "" ? $subject : "Nuevo mensaje de $fullname";

$email_content = "Nombre: $fullname\n";
$email_content .= "Email: $email\n";
$email_content .= "Asunto: $email_subject\n\n";
$email_content .= "Mensaje:\n$message\n";

if (!empty($_SERVER["HTTP_REFERER"])) {
    $email_content .= "\nOrigen: " . $_SERVER["HTTP_REFERER"] . "\n";
}

$email_headers = "From: Anglo Consultores <$sender>\r\n";
$email_headers .= "Reply-To: $fullname <$email>\r\n";
$email_headers .= "Content-Type: text/plain; charset=UTF-8";

if (mail($recipient, $email_subject, $email_content, $email_headers)) {
    send_response(200, "Gracias. Su mensaje fue enviado correctamente.");
}

send_response(500, "No se pudo enviar el mensaje. Inténtelo nuevamente.");
