import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import {
  bgbServices, bgbBarbers, bgbTimeSlots, bgbNextDays, bgbSlotTaken, bgbPrice,
} from "@/config/blackGold";
import "./blackgold.css";

const STEPS = ["Serviço", "Profissional", "Data", "Horário", "Seus dados"] as const;

const WEEKDAYS = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

function toISO(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function formatDateLong(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return `${WEEKDAYS[date.getDay()]}, ${d} de ${MONTHS[m - 1]} de ${y}`;
}

export function BlackGoldBooking() {
  const [step, setStep] = useState(0);
  const [serviceId, setServiceId] = useState<string | null>(null);
  const [barberId, setBarberId] = useState<string | null>(null);
  const [dateISO, setDateISO] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const service = bgbServices.find((s) => s.id === serviceId) ?? null;
  const barber = bgbBarbers.find((b) => b.id === barberId) ?? null;
  const days = useMemo(() => bgbNextDays(10), []);
  const slots = useMemo(() => bgbTimeSlots(), []);

  function pickService(id: string) { setServiceId(id); setStep(1); }
  function pickBarber(id: string) { setBarberId(id); setTime(null); setStep(2); }
  function pickDate(iso: string) { setDateISO(iso); setTime(null); setStep(3); }
  function pickTime(t: string) { setTime(t); setStep(4); }

  function confirm() {
    const errs: Record<string, string> = {};
    if (name.trim().length < 2) errs.name = "Informe seu nome.";
    if (phone.replace(/\D/g, "").length < 8) errs.phone = "Informe um telefone válido com DDD.";
    setErrors(errs);
    if (Object.keys(errs).length === 0) setDone(true);
  }

  function reset() {
    setStep(0); setServiceId(null); setBarberId(null); setDateISO(null);
    setTime(null); setName(""); setPhone(""); setErrors({}); setDone(false);
  }

  const canGoBack = step > 0;

  return (
    <div className="bgb">
      <a className="bgb-skip" href="#bgb-agendamento">Ir para o agendamento</a>

      <header className="bgb-header">
        <div className="bgb-container bgb-header__inner">
          <Link to="/projetos/black-gold-barber" className="bgb-logo" aria-label="Black Gold Barber — página inicial">
            <svg className="bgb-logo__mark" viewBox="0 0 40 48" aria-hidden="true" focusable="false">
              <path d="M9 11 L11.5 4 L20 9.5 L28.5 4 L31 11 Z" fill="#C9A45C" />
              <text x="20" y="43" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontSize="32" fontWeight="700" fill="#C9A45C">B</text>
            </svg>
            <span className="bgb-logo__text">
              <span className="bgb-logo__name">BLACK<b>GOLD</b></span>
              <span className="bgb-logo__sub">BARBER</span>
            </span>
          </Link>
          <Link to="/projetos/black-gold-barber" className="bgb-btn bgb-btn--ghost bgb-btn--sm">Voltar ao site</Link>
        </div>
      </header>

      <main className="bgb-container bgb-booking-main" id="bgb-agendamento">
        {done ? (
          <section className="bgb-done" aria-labelledby="bgb-done-title">
            <div className="bgb-done__icon" aria-hidden="true">✓</div>
            <h2 id="bgb-done-title">Agendamento simulado com sucesso</h2>
            <p>
              {name.trim()}, seu horário demonstrativo ficou assim:
            </p>
            <div className="bgb-done__recap">
              <strong>{service?.name}</strong> com <strong>{barber?.name}</strong>
              <br />
              {dateISO ? formatDateLong(dateISO) : ""} às {time}
              <br />
              Valor ilustrativo: {service ? bgbPrice(service.price) : "—"}
            </div>
            <p>
              Esta é apenas uma demonstração: nenhuma reserva real foi criada e nenhum dado foi enviado
              ou armazenado.
            </p>
            <div className="bgb-done__actions">
              <button type="button" className="bgb-btn bgb-btn--ghost" onClick={reset}>Fazer novo agendamento</button>
              <Link to="/projetos/black-gold-barber" className="bgb-btn bgb-btn--gold">Voltar ao site</Link>
            </div>
          </section>
        ) : (
          <>
            <nav aria-label="Etapas do agendamento">
              <ol className="bgb-stepper">
                {STEPS.map((label, i) => (
                  <li
                    key={label}
                    aria-current={i === step ? "step" : undefined}
                    className={i < step ? "is-done" : undefined}
                  >
                    {label}
                  </li>
                ))}
              </ol>
            </nav>
            <p className="bgb-stepper-now" aria-hidden="true">
              Etapa {step + 1} de {STEPS.length} — {STEPS[step]}
            </p>

            <div className="bgb-layout">
              <section className="bgb-panel" aria-label="Etapa do agendamento">
                {step === 0 && (
                  <>
                    <h2>Escolha o serviço</h2>
                    <p className="bgb-panel__sub">Valores e durações ilustrativos.</p>
                    <div className="bgb-options">
                      {bgbServices.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          className={`bgb-option${serviceId === s.id ? " is-selected" : ""}`}
                          onClick={() => pickService(s.id)}
                        >
                          <span>
                            <span className="bgb-option__name">{s.name}</span>
                            <span className="bgb-option__detail">{s.durationMin} min</span>
                          </span>
                          <span className="bgb-option__price">{bgbPrice(s.price)}</span>
                        </button>
                      ))}
                    </div>
                  </>
                )}

                {step === 1 && (
                  <>
                    <h2>Escolha o profissional</h2>
                    <p className="bgb-panel__sub">Cada barbeiro tem sua especialidade.</p>
                    <div className="bgb-options">
                      {bgbBarbers.map((b) => (
                        <button
                          key={b.id}
                          type="button"
                          className={`bgb-option${barberId === b.id ? " is-selected" : ""}`}
                          onClick={() => pickBarber(b.id)}
                        >
                          <img src={b.photo} alt="" width={56} height={56} />
                          <span>
                            <span className="bgb-option__name">{b.name}</span>
                            <span className="bgb-option__detail">{b.role}</span>
                          </span>
                        </button>
                      ))}
                    </div>
                  </>
                )}

                {step === 2 && (
                  <>
                    <h2>Escolha a data</h2>
                    <p className="bgb-panel__sub">Atendimento de terça a sábado (agenda fictícia).</p>
                    <div className="bgb-dates">
                      {days.map((d) => {
                        const iso = toISO(d);
                        return (
                          <button
                            key={iso}
                            type="button"
                            className={`bgb-date${dateISO === iso ? " is-selected" : ""}`}
                            onClick={() => pickDate(iso)}
                          >
                            <span className="bgb-date__dow">{WEEKDAYS[d.getDay()]}</span>
                            <span className="bgb-date__day">{d.getDate()}</span>
                            <span className="bgb-date__month">{MONTHS[d.getMonth()]}</span>
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}

                {step === 3 && (
                  <>
                    <h2>Escolha o horário</h2>
                    <p className="bgb-panel__sub">
                      {dateISO ? formatDateLong(dateISO) : ""} — horários riscados estão ocupados nesta simulação.
                    </p>
                    <div className="bgb-slots">
                      {slots.map((t) => {
                        const taken = dateISO && barberId ? bgbSlotTaken(dateISO, t, barberId) : false;
                        return (
                          <button
                            key={t}
                            type="button"
                            className={`bgb-slot${time === t ? " is-selected" : ""}`}
                            disabled={taken}
                            onClick={() => pickTime(t)}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}

                {step === 4 && (
                  <>
                    <h2>Seus dados</h2>
                    <p className="bgb-panel__sub">Usados apenas nesta tela — nada é enviado ou guardado.</p>
                    <div className="bgb-field">
                      <label htmlFor="bgb-nome">Nome</label>
                      <input
                        id="bgb-nome"
                        value={name}
                        maxLength={100}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Seu nome"
                        aria-invalid={!!errors.name}
                      />
                      {errors.name && <p className="bgb-field__err">{errors.name}</p>}
                    </div>
                    <div className="bgb-field">
                      <label htmlFor="bgb-fone">Telefone / WhatsApp</label>
                      <input
                        id="bgb-fone"
                        value={phone}
                        maxLength={20}
                        inputMode="tel"
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(00) 90000-0000"
                        aria-invalid={!!errors.phone}
                      />
                      {errors.phone && <p className="bgb-field__err">{errors.phone}</p>}
                    </div>
                  </>
                )}

                <div className="bgb-actions">
                  <button
                    type="button"
                    className="bgb-btn bgb-btn--ghost"
                    disabled={!canGoBack}
                    onClick={() => setStep((s) => Math.max(0, s - 1))}
                  >
                    Voltar
                  </button>
                  {step === 4 && (
                    <button type="button" className="bgb-btn bgb-btn--gold" onClick={confirm}>
                      Confirmar agendamento demonstrativo
                    </button>
                  )}
                </div>
              </section>

              <aside className="bgb-summary" aria-labelledby="bgb-sum-title">
                <h2 className="bgb-summary__title" id="bgb-sum-title">Resumo</h2>
                <dl className="bgb-summary__list">
                  <div><dt>Serviço</dt><dd>{service?.name ?? "—"}</dd></div>
                  <div><dt>Profissional</dt><dd>{barber?.name ?? "—"}</dd></div>
                  <div><dt>Data</dt><dd>{dateISO ? formatDateLong(dateISO) : "—"}</dd></div>
                  <div><dt>Horário</dt><dd>{time ?? "—"}</dd></div>
                  <div><dt>Duração</dt><dd>{service ? `${service.durationMin} min` : "—"}</dd></div>
                </dl>
                <div className="bgb-summary__total">
                  <span>Total</span>
                  <strong>{service ? bgbPrice(service.price) : "—"}</strong>
                </div>
                <p className="bgb-summary__note">Valores, durações e horários ilustrativos.</p>
              </aside>
            </div>
          </>
        )}
      </main>

      <footer className="bgb-footer--booking">
        <div className="bgb-container">
          <Link to="/projetos" className="bgb-back">
            <ArrowLeft size={14} aria-hidden="true" /> Voltar ao portfólio
          </Link>
          <p style={{ margin: "14px 0 0" }}>
            Demonstração · Barbearia, serviços e profissionais fictícios · Nenhum dado é enviado ou armazenado.
          </p>
        </div>
      </footer>
    </div>
  );
}
