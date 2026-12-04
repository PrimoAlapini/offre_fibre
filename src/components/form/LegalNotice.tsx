const LegalNotice = () => (
  <div className="mx-auto mt-6 max-w-[550px] rounded-lg text-left text-[10px] leading-relaxed text-slate-700">
    * En soumettant votre demande, vous acceptez d'être contacté(e) rapidement par un partenaire qui
    vous présentera une offre commerciale. Vous pouvez accéder à la preuve de votre consentement ou
    retirer votre consentement à tout moment en écrivant à{' '}
    <a href="mailto:dpo@factolead.com" className="font-semibold underline">
      dpo@factolead.com
    </a>
    . Pour tout savoir sur la gestion de vos données et vos droits, consultez notre{' '}
    <a
      href="/politique_de_confidentialite"
      target="_blank"
      rel="noreferrer"
      className="font-semibold underline"
    >
      Politique de confidentialité
    </a>
    .
  </div>
)

export default LegalNotice
