import { LockKeyhole, Mail } from "lucide-react";
import { signIn } from "./actions";

export default async function LoginPage({
  searchParams
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;

  return (
    <main className="login-page">
      <section className="login-visual">
        <div className="brand">
          <div className="brand-mark">OC</div>
          <div>
            <div>Odonto Clean</div>
            <small>Dra. Jessica Karoline<br />CRO 00000</small>
          </div>
        </div>

        <div>
          <h1>Clínica, agenda e prontuário no mesmo fluxo.</h1>
          <p>
            Sistema web responsivo para recepção, dentistas e financeiro trabalharem
            com dados centralizados, acesso por perfil e banco em nuvem.
          </p>
        </div>
      </section>

      <section className="login-panel">
        <div>
          <h2>Entrar</h2>
          <p>Use seu acesso da clínica para continuar.</p>
        </div>

        <form action={signIn}>
          {params.error ? (
            <div className="status warn">E-mail ou senha inválidos.</div>
          ) : null}

          <div className="field">
            <label htmlFor="email">E-mail</label>
            <div style={{ position: "relative" }}>
              <Mail
                aria-hidden="true"
                size={18}
                style={{ color: "#637381", left: 12, position: "absolute", top: 12 }}
              />
              <input
                id="email"
                name="email"
                type="email"
                placeholder="voce@clinica.com.br"
                required
                style={{ paddingLeft: 38 }}
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="password">Senha</label>
            <div style={{ position: "relative" }}>
              <LockKeyhole
                aria-hidden="true"
                size={18}
                style={{ color: "#637381", left: 12, position: "absolute", top: 12 }}
              />
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Sua senha"
                required
                style={{ paddingLeft: 38 }}
              />
            </div>
          </div>

          <button className="btn primary" type="submit">
            Acessar sistema
          </button>
        </form>

        <small>
          Autenticação preparada com Auth.js. Os dados ficam em arquivo local
          enquanto o projeto ainda está em protótipo.
        </small>
      </section>
    </main>
  );
}
