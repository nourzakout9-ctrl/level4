import "./Footer.css"
import { useTranslation } from 'react-i18next';


export default function Footer() {
  const { t, i18n } = useTranslation();
  return (
    <div>
          <footer>
        {t("reactLevel1")}
        <span>🧡</span>
      </footer>
    </div>
  )
}