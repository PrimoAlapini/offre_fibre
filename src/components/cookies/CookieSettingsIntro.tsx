const Link = ({ href, children }: { href: string; children: string }) => (
  <a href={href} target="_blank" rel="noreferrer" className="text-brand-500 underline">
    {children}
  </a>
)

const CookieSettingsIntro = () => (
  <div className="flex flex-col gap-y-2 text-[13px]">
    <p>
      Nous utilisons des cookies, certains sont strictement nécessaires, et d'autres sont
      optionnels. Les cookies sont utilisés pour la personnalisation des annonces. Pour plus
      d'informations, lire notre{' '}
      <Link href="/politique_de_confidentialite">Politique de protection des données</Link> et les{' '}
      <Link href="/gestion_des_cookies/">Cookies</Link>. Vous pouvez en apprendre plus à propos de
      Google Ads et de ses traitements de données dans sa{' '}
      <Link href="https://business.safety.google/privacy/">politique de confidentialité</Link>.
    </p>
    <p>
      Vous pouvez personnaliser vos paramètres en activant les types de cookies avec lesquels vous
      êtes d'accord.
    </p>
  </div>
)

export default CookieSettingsIntro
