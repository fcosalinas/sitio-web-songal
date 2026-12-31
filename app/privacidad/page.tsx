import type { Metadata } from "next";
import Link from "next/link";

import { CONTACT_EMAIL } from "../components/contact-info";

export const metadata: Metadata = {
  title: "Política de Privacidad — Surmetric SpA",
  description:
    "Cómo Surmetric SpA trata los datos personales que recibe por su sitio web y canales de contacto, según la Ley 19.628 y su reforma, la Ley 21.719.",
};

export default function PrivacidadPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
        <p className="marker-num text-brand-teal-dark uppercase">Legal</p>
        <h1 className="mt-4 font-display text-4xl lg:text-5xl tracking-tight text-brand-dark leading-tight">
          Política de Privacidad
        </h1>
        <p className="mt-4 text-brand-dark/70 text-sm">
          Versión 3 · Última actualización: 31 de diciembre de 2026
        </p>

        <div className="mt-12 space-y-10 text-brand-dark/80 leading-relaxed">
          <Section title="1. Responsable y alcance">
            <p>
              <strong>Surmetric SpA</strong> (en adelante, &ldquo;Surmetric&rdquo;), con domicilio en la comuna de La Unión, Región de Los Ríos, Chile, es responsable del tratamiento de los datos personales que recibe a través del sitio <strong>surmetric.cl</strong> y de los canales de contacto que se publican en él.
            </p>
            <p className="mt-3">
              Para cualquier consulta o solicitud sobre sus datos, escríbanos a{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-brand-teal-dark underline"
              >
                {CONTACT_EMAIL}
              </a>.
            </p>
            <p className="mt-3">
              Esta política no cubre otros sitios a los que enlazamos, aunque sean productos de Surmetric.
            </p>
          </Section>

          <Section title="2. Marco legal">
            <p>
              Hoy rige la Ley 19.628 sobre protección de la vida privada. La Ley 21.719, que la reforma, entra en vigencia el 15 de octubre de 2027, según la Ley 21.855. Esta política informa sobre ambas e indica qué cambia desde esa fecha.
            </p>
          </Section>

          <Section title="3. Datos que tratamos y de dónde provienen">
            <p>
              Este sitio no tiene formularios ni registro de usuarios, y no usa cookies de seguimiento ni herramientas de analítica. Tratamos dos tipos de datos:
            </p>
            <ul className="mt-2 list-disc pl-5 space-y-1">
              <li><strong>Datos de contacto</strong>: los que usted nos entrega al escribirnos por WhatsApp o correo electrónico, como su nombre, número de teléfono o dirección de correo, empresa y el contenido de su mensaje.</li>
              <li><strong>Datos técnicos de conexión</strong>: al visitar el sitio, nuestro proveedor de alojamiento recibe datos como la dirección IP, el navegador y la página solicitada. Son necesarios para entregarle el sitio y mantenerlo seguro.</li>
            </ul>
            <p className="mt-3">
              Corresponden a personas que visitan el sitio o que nos contactan. Los obtenemos de usted o de su conexión, no de fuentes de acceso público. Le pedimos no enviarnos datos sensibles, como información de salud, por estos canales.
            </p>
          </Section>

          <Section title="4. Para qué los usamos y con qué base legal">
            <ul className="mt-2 list-disc pl-5 space-y-1">
              <li><strong>Responder su consulta, agendar reuniones y enviarle la información que solicite</strong>: nos basamos en la autorización que usted nos da al escribirnos para ese fin. Desde el 15 de octubre de 2027, también en las medidas previas a un contrato que usted solicite (artículo 13 letra c de la Ley 19.628 reformada).</li>
              <li><strong>Gestionar la relación comercial, si contrata con nosotros</strong>: para cumplir el contrato y nuestras obligaciones legales. Desde el 15 de octubre de 2027, conforme al artículo 13 letras b y c.</li>
              <li><strong>Entregar el sitio y mantenerlo seguro</strong>: desde esa misma fecha nos basamos en nuestro interés legítimo en que el sitio funcione y esté protegido (artículo 13 letra d).</li>
            </ul>
            <p className="mt-3">
              Puede retirar su autorización en cualquier momento escribiéndonos. El retiro no afecta lo realizado antes.
            </p>
          </Section>

          <Section title="5. Destinatarios y transferencias internacionales">
            <p>
              No vendemos sus datos ni los cedemos a terceros con fines comerciales. Intervienen estos proveedores:
            </p>
            <ul className="mt-2 list-disc pl-5 space-y-1">
              <li><strong>Vercel</strong>: aloja este sitio y recibe los datos técnicos de conexión.</li>
              <li><strong>WhatsApp (Meta)</strong>: si pulsa un enlace de WhatsApp, su navegador se conecta con Meta, que recibe datos técnicos como su dirección IP y el texto sugerido del mensaje. Si nos escribe, también transmite sus mensajes. Meta trata estos datos conforme a sus propias políticas de privacidad.</li>
              <li><strong>Hostinger</strong>: provee nuestro correo electrónico y almacena los mensajes enviados a {CONTACT_EMAIL} en Francia y Alemania.</li>
            </ul>
            <p className="mt-3">
              Vercel y Meta son empresas de Estados Unidos, y Hostinger guarda los correos en la Unión Europea, por lo que sus datos se tratan fuera de Chile. Si prefiere no usar WhatsApp, puede escribirnos por correo.
            </p>
          </Section>

          <Section title="6. Plazo de conservación">
            <p>
              Conservamos sus datos de contacto mientras sean necesarios para atender su consulta. Si llegamos a tener una relación comercial, los conservamos mientras dure y por los plazos legales que correspondan después.
            </p>
          </Section>

          <Section title="7. Sus derechos">
            <p>
              Conforme a la Ley 19.628, hoy puede pedirnos gratuitamente:
            </p>
            <ul className="mt-2 list-disc pl-5 space-y-1">
              <li><strong>Información</strong>: qué datos suyos tenemos, de dónde provienen, para qué los usamos y a quién se transmiten.</li>
              <li><strong>Modificación</strong>: corregir datos erróneos, inexactos, equívocos o incompletos.</li>
              <li><strong>Eliminación o bloqueo</strong>: borrar sus datos o suspender su uso, en los casos que indica la ley.</li>
            </ul>
            <p className="mt-3">
              Desde el 15 de octubre de 2027 podrá ejercer los derechos de <strong>acceso, rectificación, supresión, oposición, portabilidad y bloqueo temporal</strong>, y el de no ser objeto de decisiones basadas únicamente en tratamiento automatizado, según las condiciones de la Ley 21.719.
            </p>
          </Section>

          <Section title="8. Cómo ejercerlos">
            <p>
              Escriba a{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-brand-teal-dark underline"
              >
                {CONTACT_EMAIL}
              </a>{" "}
              e indique su nombre, el derecho que quiere ejercer, los datos a los que se refiere y un medio para responderle. Podemos pedirle antecedentes para verificar su identidad.
            </p>
            <ul className="mt-2 list-disc pl-5 space-y-1">
              <li><strong>Hoy</strong>: la ley fija un plazo de dos días hábiles para pronunciarnos. Si no lo hacemos o rechazamos su solicitud, puede recurrir al juez de letras en lo civil de nuestro domicilio.</li>
              <li><strong>Desde el 15 de octubre de 2027</strong>: el plazo será de treinta días corridos, prorrogable una vez por hasta treinta más. Si no respondemos a tiempo, podrá reclamar ante la Agencia de Protección de Datos Personales. Si rechazamos su solicitud, tendrá treinta días hábiles para hacerlo.</li>
            </ul>
          </Section>

          <Section title="9. Decisiones automatizadas">
            <p>
              Este sitio no toma decisiones automatizadas sobre usted ni elabora perfiles.
            </p>
          </Section>

          <Section title="10. Seguridad">
            <p>
              El sitio opera bajo HTTPS, que cifra la conexión entre su navegador y el servidor que aloja el sitio. Adoptamos medidas técnicas y organizativas razonables para proteger los datos que nos comunica.
            </p>
          </Section>

          <Section title="11. Cambios a esta política">
            <p>
              Podemos actualizar esta política por cambios legales o en nuestros procesos. La versión y la fecha vigentes aparecen al inicio de esta página.
            </p>
          </Section>
        </div>

        <div className="mt-16 pt-8 border-t border-brand-gray-100">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-brand-teal-dark hover:underline text-sm font-medium"
          >
            ← Volver al sitio
          </Link>
        </div>
      </div>
    </main>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="font-display text-xl text-brand-dark mb-3">{title}</h2>
      {children}
    </section>
  );
}
