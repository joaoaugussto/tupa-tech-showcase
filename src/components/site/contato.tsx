import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Check, Mail, MessageCircle } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

import { useCorDaSecao, type MudarCor } from "@/components/site/cor";
import { Titulo } from "@/components/site/titulo";
import { contactSchema } from "@/lib/contact-schema";
import { sendContact } from "@/lib/contact.functions";
import { EMAIL, whatsapp } from "@/lib/site";
import { formatarTelefone } from "@/lib/telefone";

export function Contato({ mudar }: { mudar: MudarCor }) {
  const ref = useCorDaSecao<HTMLElement>("verde", mudar);
  const [pronto, setPronto] = useState(false);
  const [erro, setErro] = useState("");
  const [telefone, setTelefone] = useState("");
  const enviar = useServerFn(sendContact);
  const envio = useMutation({ mutationFn: enviar });
  useEffect(() => setPronto(true), []);

  function aoEnviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const dados = contactSchema.safeParse({
      name: f.get("name"),
      phone: telefone,
      message: f.get("message"),
      trap: f.get("website") ?? "",
    });
    if (!dados.success) {
      setErro(dados.error.issues[0]?.message ?? "Confira os campos.");
      return;
    }
    setErro("");
    envio.mutate({ data: dados.data });
  }

  const falhou = envio.isError || envio.data?.ok === false;
  const cartao = (
    <div className="cartao">
      <AnimatePresence mode="wait" initial={false}>
        {envio.data?.ok ? (
          <motion.div
            key="ok"
            className="recebido"
            role="status"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span>
              <Check aria-hidden="true" />
            </span>
            <h3>Mensagem recebida</h3>
            <p>A gente chama você no WhatsApp {telefone}.</p>
            <button
              type="button"
              className="botao botao-linha"
              onClick={() => {
                envio.reset();
                setTelefone("");
              }}
            >
              Enviar outra mensagem
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={aoEnviar}
            onChange={() => setErro("")}
            noValidate
            exit={{ opacity: 0, y: -16 }}
          >
            <label>
              Seu nome
              <input name="name" autoComplete="name" maxLength={100} />
            </label>
            <label>
              Seu WhatsApp
              <input
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                placeholder="(17) 99999-9999"
                value={telefone}
                onChange={(e) => setTelefone(formatarTelefone(e.target.value))}
              />
            </label>
            <label className="inteiro">
              O que você precisa resolver
              <textarea
                name="message"
                rows={5}
                maxLength={5000}
                placeholder="Ex.: controlo os serviços da oficina numa planilha e perco o que já foi pago"
              />
            </label>
            <label className="armadilha" aria-hidden="true">
              Website
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
            {(erro || falhou) && (
              <p role="alert" className="erro">
                {erro || `Não deu para enviar agora. Tente de novo ou escreva para ${EMAIL}.`}
              </p>
            )}
            <button
              type="submit"
              className="botao botao-ambar inteiro"
              disabled={envio.isPending || !pronto}
            >
              {envio.isPending ? "Enviando" : "Enviar mensagem"}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <section id="contato" data-secao="contato" className="contato" ref={ref}>
      <div className="faixa contato-grade">
        <div>
          <Titulo texto="Conta o que você precisa." />
          <p>
            Pode ser uma ideia solta ou um problema que se repete todo dia. A gente responde dizendo
            se dá para resolver e por onde começar.
          </p>
          <ul>
            <li>
              <a
                href={whatsapp(
                  "Oi! Vim pelo site da Tupã Tech e quero conversar sobre um sistema.",
                )}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle aria-hidden="true" />
                Chamar no WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`}>
                <Mail aria-hidden="true" />
                {EMAIL}
              </a>
            </li>
          </ul>
        </div>
        {cartao}
      </div>
    </section>
  );
}
