// Contenido de Contacto por idioma. ES = original; EN traducido con criterio
// empresarial (pendiente de revisión humana). PT reutiliza ES.
import type { Locale } from "../i18n/config";
interface AyudaItem { titulo: string; texto: string }
interface Faq { pregunta: string; respuesta: string }
interface SelectOption { value: string; label: string }

export interface ContactoContent {
  seoTitle: string;
  seoDesc: string;
  migaHome: string;
  migaActual: string;
  heroH1: string;
  heroP: string;
  agendarIntro: string;
  agendar: string;
  form: {
    intro: string;
    perfilLabel: string;
    perfilPlaceholder: string;
    perfilOpciones: SelectOption[];
    nombreLabel: string;
    emailLabel: string;
    telLabel: string;
    telPaisPlaceholder: string;
    telPaisAria: string;
    telAreaPlaceholder: string;
    telAreaAria: string;
    telNumeroPlaceholder: string;
    telNumeroAria: string;
    mensajeLabel: string;
    mensajePlaceholder: string;
    trampaLabel: string;
    error: string;
    errorEnvio: string;
    boton: string;
    enviando: string;
  };
  exito: { h2: string; p: string };
  ayudaH2: string;
  ayuda: AyudaItem[];
  faqH2: string;
  faqs: Faq[];
  linkFinal: string;
}

export const contactoContent: Record<Locale, ContactoContent> = {
  es: {
    seoTitle: "Contacto | Teamcubation",
    seoDesc: "Conversemos sobre el próximo paso de su equipo: qué proceso necesita mejorar, qué quiere construir y qué programa se ajusta a su necesidad.",
    migaHome: "Inicio",
    migaActual: "Contacto",
    heroH1: "Conversemos",
    heroP: "Cuéntenos qué proceso necesita mejorar, qué quiere construir y cómo trabaja hoy su equipo. En una conversación con Teamcubation podemos identificar qué programa se ajusta a su necesidad y qué información hace falta para definir el primer paso.",
    agendarIntro: "¿Prefiere una llamada? Elija día y horario en nuestra agenda.",
    agendar: "Agendar una conversación",
    form: {
      intro: "O escríbanos y le respondemos en menos de 48 horas hábiles.",
      perfilLabel: "Su perfil",
      perfilPlaceholder: "Elija el que mejor lo describa",
      perfilOpciones: [
        { value: "empresa", label: "Represento a una empresa" },
        { value: "rrhh", label: "Trabajo en RRHH o desarrollo de talento" },
        { value: "tech", label: "Lidero un equipo de tecnología" },
        { value: "persona", label: "Busco entrenarme individualmente" },
        { value: "otro", label: "Otro" },
      ],
      nombreLabel: "Nombre",
      emailLabel: "Email",
      telLabel: "Teléfono",
      telPaisPlaceholder: "País",
      telPaisAria: "Código de país",
      telAreaPlaceholder: "Área",
      telAreaAria: "Código de área",
      telNumeroPlaceholder: "Número",
      telNumeroAria: "Número",
      mensajeLabel: "Su mensaje",
      mensajePlaceholder: "Qué proceso necesita mejorar, qué quiere construir y cómo trabaja hoy su equipo.",
      trampaLabel: "No complete este campo",
      error: "Elija su perfil y complete su nombre, un email válido y el mensaje.",
      errorEnvio: "Ocurrió un error al enviar el formulario. Por favor, intente nuevamente.",
      boton: "Enviar mensaje",
      enviando: "Enviando...",
    },
    exito: {
      h2: "Recibimos su mensaje.",
      p: "Nos pondremos en contacto en menos de 48 horas hábiles para coordinar la conversación.",
    },
    ayudaH2: "¿Qué nos ayuda a entender su necesidad?",
    ayuda: [
      { titulo: "El equipo.", texto: "Quiénes participan y qué experiencia tienen usando IA o desarrollando software." },
      { titulo: "El punto de partida.", texto: "Qué herramientas utilizan hoy y qué resultado quieren alcanzar." },
    ],
    faqH2: "Antes de conversar.",
    faqs: [
      { pregunta: "¿Necesito haber elegido un programa?", respuesta: "No. Podemos conversar sobre el objetivo de su equipo y evaluar qué programa corresponde." },
      { pregunta: "¿Puedo contactar si mi empresa todavía no usa IA?", respuesta: "Sí. Podemos revisar el punto de partida y evaluar si conviene empezar con Starter AI o realizar un Discovery para priorizar oportunidades." },
    ],
    linkFinal: "Comparar los programas de Teamcubation",
  },

  // Español de España: tutea y usa vocabulario peninsular. Los value del perfil son los de ES
  // (los recibe la API del formulario).
  "es-es": {
    seoTitle: "Contacto | Teamcubation",
    seoDesc: "Hablemos del próximo paso de tu equipo: qué proceso necesitas mejorar, qué quieres construir y qué programa se ajusta a tu necesidad.",
    migaHome: "Inicio",
    migaActual: "Contacto",
    heroH1: "Hablemos",
    heroP: "Cuéntanos qué proceso necesitas mejorar, qué quieres construir y cómo trabaja hoy tu equipo. En una conversación con Teamcubation podemos identificar qué programa se ajusta a tu necesidad y qué información hace falta para definir el primer paso.",
    agendarIntro: "¿Prefieres una llamada? Elige día y hora en nuestra agenda.",
    agendar: "Reservar una llamada",
    form: {
      intro: "O escríbenos y te respondemos en menos de 48 horas laborables.",
      perfilLabel: "Tu perfil",
      perfilPlaceholder: "Elige el que mejor te defina",
      perfilOpciones: [
        { value: "empresa", label: "Represento a una empresa" },
        { value: "rrhh", label: "Trabajo en RR. HH. o desarrollo de talento" },
        { value: "tech", label: "Dirijo un equipo de tecnología" },
        { value: "persona", label: "Quiero formarme a título individual" },
        { value: "otro", label: "Otro" },
      ],
      nombreLabel: "Nombre",
      emailLabel: "Correo electrónico",
      telLabel: "Teléfono",
      telPaisPlaceholder: "País",
      telPaisAria: "Prefijo del país",
      telAreaPlaceholder: "Prefijo",
      telAreaAria: "Prefijo de zona",
      telNumeroPlaceholder: "Número",
      telNumeroAria: "Número",
      mensajeLabel: "Tu mensaje",
      mensajePlaceholder: "Qué proceso necesitas mejorar, qué quieres construir y cómo trabaja hoy tu equipo.",
      trampaLabel: "No rellenes este campo",
      error: "Elige tu perfil y rellena tu nombre, un correo electrónico válido y el mensaje.",
      errorEnvio: "Se ha producido un error al enviar el formulario. Por favor, inténtalo de nuevo.",
      boton: "Enviar mensaje",
      enviando: "Enviando...",
    },
    exito: {
      h2: "Hemos recibido tu mensaje.",
      p: "Nos pondremos en contacto contigo en menos de 48 horas laborables para concertar la conversación.",
    },
    ayudaH2: "¿Qué nos ayuda a entender tu necesidad?",
    ayuda: [
      { titulo: "El equipo.", texto: "Quiénes participan y qué experiencia tienen usando la IA o desarrollando software." },
      { titulo: "El punto de partida.", texto: "Qué herramientas usan hoy y qué resultado quieren conseguir." },
    ],
    faqH2: "Antes de hablar.",
    faqs: [
      { pregunta: "¿Necesito haber elegido un programa?", respuesta: "No. Podemos hablar del objetivo de tu equipo y valorar qué programa corresponde." },
      { pregunta: "¿Puedo contactar si mi empresa todavía no usa la IA?", respuesta: "Sí. Podemos revisar el punto de partida y valorar si conviene empezar con Starter AI o hacer un Discovery para priorizar oportunidades." },
    ],
    linkFinal: "Compara los programas de Teamcubation",
  },

  en: {
    seoTitle: "Contact | Teamcubation",
    seoDesc: "Let's talk about your team's next step: which process you need to improve, what you want to build and which program fits your need.",
    migaHome: "Home",
    migaActual: "Contact",
    heroH1: "Let's talk",
    heroP: "Tell us which process you need to improve, what you want to build and how your team works today. In a conversation with Teamcubation we can identify which program fits your need and what information is required to define the first step.",
    agendarIntro: "Prefer a call? Pick a day and time in our calendar.",
    agendar: "Schedule a conversation",
    form: {
      intro: "Or write to us and we'll get back to you within 48 business hours.",
      perfilLabel: "Your profile",
      perfilPlaceholder: "Pick what best describes you",
      perfilOpciones: [
        { value: "empresa", label: "I represent a company" },
        { value: "rrhh", label: "I work in HR or talent development" },
        { value: "tech", label: "I lead a technology team" },
        { value: "persona", label: "I'm looking to train individually" },
        { value: "otro", label: "Other" },
      ],
      nombreLabel: "Name",
      emailLabel: "Email",
      telLabel: "Phone",
      telPaisPlaceholder: "Country",
      telPaisAria: "Country code",
      telAreaPlaceholder: "Area",
      telAreaAria: "Area code",
      telNumeroPlaceholder: "Number",
      telNumeroAria: "Number",
      mensajeLabel: "Your message",
      mensajePlaceholder: "Which process you need to improve, what you want to build and how your team works today.",
      trampaLabel: "Leave this field empty",
      error: "Please choose your profile and enter your name, a valid email and the message.",
      errorEnvio: "An error occurred while sending the form. Please try again.",
      boton: "Send message",
      enviando: "Sending...",
    },
    exito: {
      h2: "We received your message.",
      p: "We'll get in touch within 48 business hours to arrange the conversation.",
    },
    ayudaH2: "What helps us understand your need?",
    ayuda: [
      { titulo: "The team.", texto: "Who takes part and what experience they have using AI or developing software." },
      { titulo: "The starting point.", texto: "Which tools they use today and what result they want to reach." },
    ],
    faqH2: "Before we talk.",
    faqs: [
      { pregunta: "Do I need to have chosen a program?", respuesta: "No. We can talk about your team's goal and assess which program fits." },
      { pregunta: "Can I get in touch if my company doesn't use AI yet?", respuesta: "Yes. We can review the starting point and assess whether it's best to begin with Starter AI or run a Discovery to prioritize opportunities." },
    ],
    linkFinal: "Compare Teamcubation's programs",
  },

  pt: {
    seoTitle: "Contato | Teamcubation",
    seoDesc: "Vamos conversar sobre o próximo passo da sua equipe: qual processo você precisa melhorar, o que quer construir e qual programa se encaixa na sua necessidade.",
    migaHome: "Início",
    migaActual: "Contato",
    heroH1: "Vamos conversar",
    heroP: "Conte para a gente qual processo você precisa melhorar, o que quer construir e como sua equipe trabalha hoje. Em uma conversa com a Teamcubation, podemos identificar qual programa se encaixa na sua necessidade e quais informações são necessárias para definir o primeiro passo.",
    agendarIntro: "Prefere uma chamada? Escolha o dia e o horário na nossa agenda.",
    agendar: "Agende uma conversa",
    form: {
      intro: "Ou escreva para nós e respondemos em menos de 48 horas úteis.",
      perfilLabel: "Seu perfil",
      perfilPlaceholder: "Escolha o que mais se aplica",
      perfilOpciones: [
        { value: "empresa", label: "Represento uma empresa" },
        { value: "rrhh", label: "Trabalho com RH ou desenvolvimento de talentos" },
        { value: "tech", label: "Lidero uma equipe de tecnologia" },
        { value: "persona", label: "Busco me treinar individualmente" },
        { value: "otro", label: "Outro" },
      ],
      nombreLabel: "Nome",
      emailLabel: "E-mail",
      telLabel: "Telefone",
      telPaisPlaceholder: "País",
      telPaisAria: "Código do país",
      telAreaPlaceholder: "Área",
      telAreaAria: "Código de área",
      telNumeroPlaceholder: "Número",
      telNumeroAria: "Número",
      mensajeLabel: "Sua mensagem",
      mensajePlaceholder: "Qual processo você precisa melhorar, o que quer construir e como sua equipe trabalha hoje.",
      trampaLabel: "Não preencha este campo",
      error: "Escolha seu perfil e preencha seu nome, um e-mail válido e a mensagem.",
      errorEnvio: "Ocorreu um erro ao enviar o formulário. Tente novamente.",
      boton: "Enviar mensagem",
      enviando: "Enviando...",
    },
    exito: {
      h2: "Recebemos sua mensagem.",
      p: "Entraremos em contato em menos de 48 horas úteis para agendar a conversa.",
    },
    ayudaH2: "O que nos ajuda a entender sua necessidade?",
    ayuda: [
      { titulo: "A equipe.", texto: "Quem participa e qual experiência tem usando IA ou desenvolvendo software." },
      { titulo: "O ponto de partida.", texto: "Quais ferramentas você usa hoje e qual resultado quer alcançar." },
    ],
    faqH2: "Antes de conversar.",
    faqs: [
      { pregunta: "Preciso ter escolhido um programa?", respuesta: "Não. Podemos conversar sobre o objetivo da sua equipe e avaliar qual programa faz sentido." },
      { pregunta: "Posso entrar em contato se minha empresa ainda não usa IA?", respuesta: "Sim. Podemos revisar o ponto de partida e avaliar se vale a pena começar com o Starter AI ou realizar um Discovery para priorizar oportunidades." },
    ],
    linkFinal: "Comparar os programas da Teamcubation",
  },
};
