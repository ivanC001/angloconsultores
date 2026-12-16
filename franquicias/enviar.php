<?php

declare(strict_types=1);

header("Content-Type: text/plain; charset=UTF-8");

if (($_SERVER["REQUEST_METHOD"] ?? "") === "POST") {
    $nombres = htmlspecialchars($_POST["nombres"] ?? "No provisto");
    $apellidos = htmlspecialchars($_POST["apellidos"] ?? "No provisto");
    $email = filter_var($_POST["email"] ?? "", FILTER_SANITIZE_EMAIL);
    $pais = htmlspecialchars($_POST["pais"] ?? "No provisto");
    $whatsapp = htmlspecialchars($_POST["whatsapp"] ?? "No provisto");

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo "correo-invalido";
        exit;
    }

    $to = "directorceldeu@gmail.com";
    $from = "businessconsulting@angloconsultores.online";

    $host = $_SERVER["HTTP_HOST"] ?? "";
    if ($host !== "") {
        $from_domain = substr(strrchr($from, "@"), 1);
        if ($from_domain && strcasecmp($from_domain, $host) !== 0 && !str_ends_with($host, $from_domain)) {
            $from = "no-reply@" . $host;
        }
    }

    $subject = "SOLICITUD FRANQUICIA: $nombres $apellidos";

    $message = "
    <html>
    <head><title>Nueva Solicitud</title></head>
    <body style='font-family: sans-serif; padding: 20px; background-color: #f4f4f4;'>
        <div style='max-width: 500px; margin: auto; background: #ffffff; border-radius: 8px; overflow: hidden; border: 1px solid #ddd;'>
            <div style='background-color: #FFDE00; padding: 20px; text-align: center;'>
                <h2 style='margin: 0; color: #000;'>NUEVA INSCRIPCIÓN</h2>
                <p style='margin: 5px 0 0;'>Anglo Consultores Online</p>
            </div>
            <div style='padding: 20px;'>
                <table style='width: 100%; border-collapse: collapse;'>
                    <tr style='border-bottom: 1px solid #eee;'><td style='padding: 10px; color: #666;'>Nombres:</td><td style='padding: 10px; font-weight: bold;'>$nombres</td></tr>
                    <tr style='border-bottom: 1px solid #eee;'><td style='padding: 10px; color: #666;'>Apellidos:</td><td style='padding: 10px; font-weight: bold;'>$apellidos</td></tr>
                    <tr style='border-bottom: 1px solid #eee;'><td style='padding: 10px; color: #666;'>Email:</td><td style='padding: 10px; font-weight: bold;'>$email</td></tr>
                    <tr style='border-bottom: 1px solid #eee;'><td style='padding: 10px; color: #666;'>País:</td><td style='padding: 10px; font-weight: bold;'>$pais</td></tr>
                    <tr><td style='padding: 10px; color: #666;'>WhatsApp:</td><td style='padding: 10px; font-weight: bold; color: #007bff;'>$whatsapp</td></tr>
                </table>
            </div>
            <div style='background-color: #f9f9f9; padding: 15px; text-align: center; font-size: 11px; color: #999;'>
                Enviado desde el formulario de angloconsultores.online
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
        echo "success";
        exit;
    }

    http_response_code(500);
    echo "error";
    exit;
}

http_response_code(405);
echo "metodo-no-permitido";
