<?php

declare(strict_types=1);

header("Content-Type: text/plain; charset=UTF-8");

if (($_SERVER["REQUEST_METHOD"] ?? "") !== "POST") {
    http_response_code(405);
    echo "metodo-no-permitido";
    exit;
}

function field(string $key): string
{
    $value = $_POST[$key] ?? "";
    if (!is_string($value)) {
        return "";
    }
    // Sin saltos de línea (evita inyección de cabeceras) ni etiquetas.
    return trim(str_replace(array("\r", "\n"), " ", strip_tags($value)));
}

function respond(int $status, string $code): void
{
    http_response_code($status);
    echo $code;
    exit;
}

// Antispam: el campo "website" está oculto para personas; si llega con contenido es un bot.
if (field("website") !== "") {
    respond(200, "success");
}

// Acepta los dos formularios:
// - contact.html:    nombres, apellidos, pais, whatsapp, email
// - franquicia.html: name (nombre completo), phone, email
$nombres = field("nombres") !== "" ? field("nombres") : field("name");
$apellidos = field("apellidos");
$pais = field("pais");
$whatsapp = field("whatsapp") !== "" ? field("whatsapp") : field("phone");
$origen = field("origen") !== "" ? field("origen") : "Sitio de franquicias";
$email = filter_var(field("email"), FILTER_SANITIZE_EMAIL);

if ($nombres === "" || $whatsapp === "") {
    respond(400, "datos-incompletos");
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(400, "correo-invalido");
}

if (empty($_POST["privacy"])) {
    respond(400, "privacidad");
}

$h = static fn(string $v): string => htmlspecialchars($v !== "" ? $v : "No provisto", ENT_QUOTES, "UTF-8");

$to = "directorceldeu@gmail.com";
$from = "businessconsulting@angloconsultores.online";

$host = $_SERVER["HTTP_HOST"] ?? "";
if ($host !== "") {
    $from_domain = substr(strrchr($from, "@"), 1);
    if ($from_domain && strcasecmp($from_domain, $host) !== 0 && !str_ends_with($host, $from_domain)) {
        $from = "no-reply@" . $host;
    }
}

$subject = "SOLICITUD FRANQUICIA: " . trim("$nombres $apellidos");

$message = "
<html>
<head><title>Nueva Solicitud</title></head>
<body style='font-family: sans-serif; padding: 20px; background-color: #f4f4f4;'>
    <div style='max-width: 500px; margin: auto; background: #ffffff; border-radius: 8px; overflow: hidden; border: 1px solid #ddd;'>
        <div style='background-color: #FFDE00; padding: 20px; text-align: center;'>
            <h2 style='margin: 0; color: #000;'>NUEVA INSCRIPCIÓN</h2>
            <p style='margin: 5px 0 0;'>Anglo Consultores · Franquicias</p>
        </div>
        <div style='padding: 20px;'>
            <table style='width: 100%; border-collapse: collapse;'>
                <tr style='border-bottom: 1px solid #eee;'><td style='padding: 10px; color: #666;'>Nombres:</td><td style='padding: 10px; font-weight: bold;'>{$h($nombres)}</td></tr>
                <tr style='border-bottom: 1px solid #eee;'><td style='padding: 10px; color: #666;'>Apellidos:</td><td style='padding: 10px; font-weight: bold;'>{$h($apellidos)}</td></tr>
                <tr style='border-bottom: 1px solid #eee;'><td style='padding: 10px; color: #666;'>Email:</td><td style='padding: 10px; font-weight: bold;'>{$h($email)}</td></tr>
                <tr style='border-bottom: 1px solid #eee;'><td style='padding: 10px; color: #666;'>País:</td><td style='padding: 10px; font-weight: bold;'>{$h($pais)}</td></tr>
                <tr style='border-bottom: 1px solid #eee;'><td style='padding: 10px; color: #666;'>WhatsApp:</td><td style='padding: 10px; font-weight: bold; color: #007bff;'>{$h($whatsapp)}</td></tr>
                <tr><td style='padding: 10px; color: #666;'>Formulario:</td><td style='padding: 10px;'>{$h($origen)}</td></tr>
            </table>
        </div>
        <div style='background-color: #f9f9f9; padding: 15px; text-align: center; font-size: 11px; color: #999;'>
            Enviado desde el formulario de angloconsultores.com
        </div>
    </div>
</body>
</html>
";

$headers = "MIME-Version: 1.0\r\n";
$headers .= "Content-type:text/html;charset=UTF-8\r\n";
$headers .= "From: Anglo Consultores Leads <$from>\r\n";
$headers .= "Reply-To: $email\r\n";

if (mail($to, $subject, $message, $headers)) {
    respond(200, "success");
}

respond(500, "error");
