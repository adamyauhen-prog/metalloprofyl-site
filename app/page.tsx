import { ContactForm } from "@/components/ContactForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { asset } from "@/lib/paths";
import { site } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero" id="top">
          <div className="hero-inner">
            <h1>
              МЫ ПРОИЗВОДИМ И
              <br />
              ДОСТАВЛЯЕМ
              <br />
              МЕТАЛЛОПРОФИЛЬ
            </h1>
            <p className="phones">
              <a href={`tel:${site.phones.velcomTel}`}>{site.phones.velcomDisplay}</a>
              {" | "}
              <a href={`tel:${site.phones.mtsTel}`}>{site.phones.mtsDisplay}</a>
            </p>
            <a className="scroll-cue" href="#uslugi" aria-label="К услугам" />
          </div>
        </section>

        <section className="section" id="uslugi">
          <div className="wrap">
            <h2 className="section-title">ВСЕ ВИДЫ ПРОФИЛЯ</h2>
            <div className="rule" />
            <div className="cards">
              <article className="card">
                <img src={asset("/images/profile-c8.jpg")} alt="Профнастил С-8" />
                <div>
                  <h3>Профнастил С-8</h3>
                  <p>
                    Профлисты С8 производятся на основе холоднокатаной стали различной толщины, которая
                    может варьироваться в пределах от 0,3 до 0,5 мм. Наличие трапециевидного профиля
                    придает настилу необходимую жесткость и прочность, при этом вес изделия остается
                    удобным для установки и эксплуатации. Применение этого материала позволяет снижать
                    затраты на монтаж.
                  </p>
                </div>
              </article>
              <article className="card">
                <img src={asset("/images/profile-mp20.jpg")} alt="Профиль МП-20" />
                <div>
                  <h3>Профиль МП-20</h3>
                  <p>
                    Профлисты МП-20 производятся из прочного легкого металла и преимущественно
                    применяются для кровельных настилов (крыша). Также листы МП-20 применяются для
                    строительства заборов, ворот, отдельных сооружений.
                  </p>
                  <p>
                    1150 – ширина листа, мм; 1100 – ширина листа рабочая; 18 – высота профиля; 67,5 –
                    ширина профиля; Толщина листа 0,45, 0,5, 0,7.
                  </p>
                </div>
              </article>
              <article className="card">
                <img src={asset("/images/production-minsk.jpg")} alt="Производство в Минске" />
                <div>
                  <h3>Производство в Минске</h3>
                  <p>
                    Мы производим металлочерепицу Финера и доставляем ее во все города Республики
                    Беларусь. Собственное производство и отлаженная логистическая система позволяют нам
                    сохранять комфортные цены для наших клиентов.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="about" id="o-nas">
          <div className="about-copy">
            <h2>О НАС</h2>
            <div className="rule" />
            <p>
              ООО &quot;ГлубокоеМеталлоПрофиль&quot; — это современное производство металлопрофиля из
              оцинкованной стали с покрытием цветным полимером. Мы производим металлопрофиль для частных
              и коммерческих целей. Заборы, кровельные покрытия, ворота, отдельные конструкции,
              металлопрофиль — это универсальный строительный материал, который пользуется высокой
              популярностью в строительстве и облагораживании жилых и нежилых зданий и территорий.
              Благодаря высокой технологичности и прочности материала, монтаж профлистов не требует
              сложных технологических процессов. Благодаря четкой логистике внутри компании мы
              гарантируем выполнение вашего заказа вовремя, и обеспечиваем своевременную и качественную
              доставку по всей стране. Собственное производство на территории Минской области позволяет
              нам сохранить доступные цены для наших клиентов.
            </p>
          </div>
          <div className="about-photo" role="img" aria-label="Производство металлопрофиля" />
        </section>

        <section className="stats" id="ceny-kratko" aria-label="Показатели компании">
          <div className="stats-grid">
            <div className="stat">
              <strong>2006</strong>
              <span>
                Год
                <br />
                основания
              </span>
            </div>
            <div className="stat">
              <strong>1364</strong>
              <span>Выполненных заказов</span>
            </div>
            <div className="stat">
              <strong>21317</strong>
              <span>Метров металлопрофиля</span>
            </div>
            <div className="stat">
              <strong>от 10BYN</strong>
              <span>За квадратный метр</span>
            </div>
          </div>
        </section>

        <section className="section" id="proekty">
          <div className="wrap">
            <h2 className="section-title">ПРОЕКТЫ</h2>
            <div className="rule" />
            <div className="gallery">
              <img src={asset("/images/project-sheets.jpeg")} alt="Складированный профнастил" />
              <img src={asset("/images/project-fence.jpg")} alt="Забор из металлопрофиля" />
              <img src={asset("/images/project-roof.jpg")} alt="Кровля из металлопрофиля" />
              <img src={asset("/images/project-green-fence.jpg")} alt="Зелёный забор из профнастила" />
            </div>
          </div>
        </section>

        <section className="section contacts" id="kontakty">
          <div className="wrap">
            <h2 className="section-title">КОНТАКТЫ</h2>
            <div className="rule" />
            <div className="contact-grid">
              <div>
                <h3>Ответы на вопросы</h3>
                <p>
                  С удовольствем ответим на все ваши вопросы по телефону{" "}
                  <a href={`tel:${site.phones.velcomTel}`}>{site.phones.velcomFull}</a>. Или просто
                  заполните форму ниже:
                </p>
                <ContactForm />
              </div>
              <div>
                <h3>Центральный офис</h3>
                <p>
                  г. Минск, ул. Монтажников, д. 12
                  <br />
                  Республика Беларусь
                </p>
                <p className="office">
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                  <br />
                  Телефон:{" "}
                  <a href={`tel:${site.phones.velcomTel}`}>{site.phones.velcomFull}</a> (Велком)
                  <br />
                  <a href={`tel:${site.phones.mtsTel}`}>{site.phones.mtsFull}</a> (МТС)
                  <br />
                  Факс: {site.phones.fax}
                </p>
                <p className="callout">
                  Звоните: <a href={`tel:${site.phones.velcomTel}`}>{site.phones.velcomFull}</a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
