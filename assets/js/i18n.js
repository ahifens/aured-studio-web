/* Aured Studio — traducción de la web (ES por defecto · EN · FR · DE · JA · CA).
   Cómo funciona: el HTML se escribe en español. Este archivo busca cada texto en el
   diccionario de abajo y lo sustituye por el idioma elegido; al volver a «Español»
   restaura el original. Para traducir un texto nuevo, añade una línea al diccionario:
     "Texto exacto en español": ["English", "Français", "Deutsch", "日本語"],
   Los trabajos del portfolio se traducen desde el panel (/admin/ → «Traducciones»). */
(() => {
  const d = document, root = d.documentElement;
  const LANGS = [
    { code: "es", name: "Español" },
    { code: "ca", name: "Català" },
    { code: "en", name: "English" },
    { code: "fr", name: "Français" },
    { code: "de", name: "Deutsch" },
    { code: "ja", name: "日本語" }
  ];
  const IDX = { en: 0, fr: 1, de: 2, ja: 3, ca: 4 };

  /* ---------- Diccionario: "español": [inglés, francés, alemán, japonés] (+ catalán en CA, más abajo) ---------- */
  const T = {
    /* Cabecera, pie y comunes */
    "Saltar al contenido": ["Skip to content", "Aller au contenu", "Zum Inhalt springen", "本文へスキップ"],
    "Aured Studio, inicio": ["Aured Studio, home", "Aured Studio, accueil", "Aured Studio, Startseite", "Aured Studio ホーム"],
    "Principal": ["Main", "Principale", "Hauptmenü", "メイン"],
    "Trabajos": ["Work", "Réalisations", "Projekte", "実績"],
    "Servicios": ["Services", "Services", "Leistungen", "サービス"],
    "Plantillas": ["Templates", "Modèles", "Vorlagen", "テンプレート"],
    "Proceso": ["Process", "Méthode", "Ablauf", "プロセス"],
    "Encargar": ["Get a quote", "Demander un devis", "Anfragen", "ご依頼"],
    "Pide presupuesto": ["Get a quote", "Demander un devis", "Angebot anfragen", "見積もりを依頼"],
    "Cambiar tema": ["Toggle theme", "Changer de thème", "Design wechseln", "テーマを切り替え"],
    "Abrir menú": ["Open menu", "Ouvrir le menu", "Menü öffnen", "メニューを開く"],
    "Software con criterio. Diseñamos y desarrollamos productos digitales claros, rápidos y fiables.": [
      "Software with purpose. We design and build clear, fast and reliable digital products.",
      "Du logiciel avec exigence. Nous concevons et développons des produits numériques clairs, rapides et fiables.",
      "Software mit Verstand. Wir gestalten und entwickeln klare, schnelle und zuverlässige digitale Produkte.",
      "ソフトウェアに、確かなこだわりを。明快で、速く、信頼できるデジタルプロダクトを設計・開発します。"],
    "Estudio": ["Studio", "Studio", "Studio", "スタジオ"],
    "Contratar": ["Hire us", "Nous confier un projet", "Beauftragen", "ご依頼"],
    "Web a medida": ["Custom website", "Site sur mesure", "Website nach Maß", "オーダーメイドのWebサイト"],
    "Legal": ["Legal", "Mentions légales", "Rechtliches", "法的情報"],
    "Aviso legal": ["Legal notice", "Mentions légales", "Impressum", "法的通知"],
    "Privacidad": ["Privacy", "Confidentialité", "Datenschutz", "プライバシー"],
    "Cookies": ["Cookies", "Cookies", "Cookies", "Cookie"],
    "Hecho a mano en España": ["Handmade in Spain", "Fait main en Espagne", "Handgemacht in Spanien", "スペインで丁寧に制作"],
    "Panel de gestión": ["Admin panel", "Espace de gestion", "Verwaltung", "管理画面"],
    "(abre en otra pestaña)": ["(opens in a new tab)", "(s’ouvre dans un nouvel onglet)", "(öffnet in neuem Tab)", "（新しいタブで開きます）"],
    "Ejemplo": ["Sample", "Exemple", "Beispiel", "サンプル"],
    "+ IVA": ["+ VAT", "HT", "zzgl. MwSt.", "税別"],
    "La quiero": ["I want it", "Je la veux", "Will ich haben", "これにする"],
    "Ver más": ["See more", "En savoir plus", "Mehr ansehen", "詳しく見る"],
    "Ver plantillas": ["See templates", "Voir les modèles", "Vorlagen ansehen", "テンプレートを見る"],
    "Pedir presupuesto": ["Get a quote", "Demander un devis", "Angebot anfragen", "見積もりを依頼"],

    /* Títulos y descripciones de página */
    "Aured Studio · Webs y software a medida": ["Aured Studio · Custom websites and software", "Aured Studio · Sites web et logiciels sur mesure", "Aured Studio · Websites und Software nach Maß", "Aured Studio · オーダーメイドのWebサイトとソフトウェア"],
    "Diseñamos y desarrollamos webs, apps y software a medida: claros, rápidos y fiables. Encarga tu proyecto o elige una plantilla lista para usar.": [
      "We design and build custom websites, apps and software: clear, fast and reliable. Commission your project or pick a ready-to-use template.",
      "Nous concevons et développons des sites, des applications et des logiciels sur mesure : clairs, rapides et fiables. Confiez-nous votre projet ou choisissez un modèle prêt à l’emploi.",
      "Wir gestalten und entwickeln Websites, Apps und Software nach Maß: klar, schnell und zuverlässig. Beauftragen Sie Ihr Projekt oder wählen Sie eine fertige Vorlage.",
      "オーダーメイドのWebサイト、アプリ、ソフトウェアを設計・開発します。明快で、速く、信頼できるものを。プロジェクトのご依頼も、すぐに使えるテンプレートのご購入も可能です。"],
    "Plantillas web · Aured Studio": ["Website templates · Aured Studio", "Modèles de sites · Aured Studio", "Website-Vorlagen · Aured Studio", "Webテンプレート · Aured Studio"],
    "Plantillas web profesionales, rápidas y accesibles. Compra y publica en días, o pide que la adaptemos a tu marca.": [
      "Professional, fast and accessible website templates. Buy and launch in days, or ask us to adapt it to your brand.",
      "Des modèles de sites professionnels, rapides et accessibles. Achetez et publiez en quelques jours, ou demandez-nous de l’adapter à votre marque.",
      "Professionelle, schnelle und barrierearme Website-Vorlagen. Kaufen und in wenigen Tagen veröffentlichen – oder wir passen sie an Ihre Marke an.",
      "プロ品質で高速、アクセシブルなWebテンプレート。購入して数日で公開。ブランドに合わせたカスタマイズもご依頼いただけます。"],
    "Encargar una web · Aured Studio": ["Commission a website · Aured Studio", "Commander un site · Aured Studio", "Website anfragen · Aured Studio", "Webサイトのご依頼 · Aured Studio"],
    "Cuéntanos tu proyecto y recibe un presupuesto cerrado para tu web, tienda o app a medida.": [
      "Tell us about your project and get a fixed quote for your custom website, shop or app.",
      "Parlez-nous de votre projet et recevez un devis ferme pour votre site, boutique ou application sur mesure.",
      "Erzählen Sie uns von Ihrem Projekt und erhalten Sie ein Festpreisangebot für Ihre Website, Ihren Shop oder Ihre App.",
      "プロジェクトについてお聞かせください。Webサイト、ネットショップ、アプリの確定見積もりをお送りします。"],
    "Solicitud enviada · Aured Studio": ["Request sent · Aured Studio", "Demande envoyée · Aured Studio", "Anfrage gesendet · Aured Studio", "送信完了 · Aured Studio"],
    "Legal · Aured Studio": ["Legal · Aured Studio", "Mentions légales · Aured Studio", "Rechtliches · Aured Studio", "法的情報 · Aured Studio"],
    "Aviso legal, privacidad, cookies y condiciones de Aured Studio.": ["Legal notice, privacy, cookies and terms of Aured Studio.", "Mentions légales, confidentialité, cookies et conditions d’Aured Studio.", "Impressum, Datenschutz, Cookies und Bedingungen von Aured Studio.", "Aured Studio の法的通知、プライバシー、Cookie、利用条件。"],

    /* Portada */
    "· Estudio de software": ["· Software studio", "· Studio de développement", "· Software-Studio", "· ソフトウェアスタジオ"],
    "Webs · Tiendas · Apps · Software a medida": ["Websites · Shops · Apps · Custom software", "Sites · Boutiques · Applis · Logiciels sur mesure", "Websites · Shops · Apps · Individualsoftware", "Webサイト · ネットショップ · アプリ · 受託開発"],
    "Hecho en España": ["Made in Spain", "Fait en Espagne", "Made in Spain", "スペイン発"],
    "Software con criterio.": ["Software with purpose.", "Du logiciel avec exigence.", "Software mit Verstand.", "ソフトウェアに、確かなこだわりを。"],
    "Software": ["Software", "Du logiciel", "Software", "ソフトウェアに、"],
    "con": ["with", "avec", "mit", "確かな"],
    "criterio.": ["purpose.", "exigence.", "Verstand.", "こだわりを。"],
    "Diseñamos y desarrollamos webs, tiendas y aplicaciones que funcionan. A medida para tu negocio, o con una plantilla lista para salir hoy.": [
      "We design and build websites, shops and apps that work. Custom-made for your business, or with a template ready to go live today.",
      "Nous concevons et développons des sites, des boutiques et des applications qui fonctionnent. Sur mesure pour votre activité, ou avec un modèle prêt à être mis en ligne aujourd’hui.",
      "Wir gestalten und entwickeln Websites, Shops und Apps, die funktionieren. Maßgeschneidert für Ihr Unternehmen – oder mit einer Vorlage, die heute noch online gehen kann.",
      "きちんと機能するWebサイト、ネットショップ、アプリを設計・開発します。ビジネスに合わせたオーダーメイドでも、今日すぐ公開できるテンプレートでも。"],
    "Pide tu web a medida": ["Order your custom website", "Demandez votre site sur mesure", "Website nach Maß anfragen", "オーダーメイドを依頼"],
    "En esta página": ["On this page", "Sur cette page", "Auf dieser Seite", "このページの内容"],
    "Dos caminos": ["Two paths", "Deux options", "Zwei Wege", "2つの選択肢"],
    "Webs que hemos creado.": ["Websites we’ve built.", "Les sites que nous avons créés.", "Websites, die wir gebaut haben.", "制作したWebサイト。"],
    "Proyectos reales, en producción o a punto de salir. Cada uno resuelve un problema concreto de su negocio.": [
      "Real projects, live or about to launch. Each one solves a specific problem for its business.",
      "Des projets réels, en ligne ou sur le point de sortir. Chacun résout un problème concret de son activité.",
      "Echte Projekte, live oder kurz vor dem Start. Jedes löst ein konkretes Problem seines Unternehmens.",
      "公開中、またはリリース間近の実際のプロジェクト。それぞれがビジネスの具体的な課題を解決しています。"],
    "Filtrar trabajos": ["Filter work", "Filtrer les réalisations", "Projekte filtern", "実績を絞り込む"],
    "Todos": ["All", "Tous", "Alle", "すべて"],
    "Plataformas": ["Platforms", "Plateformes", "Plattformen", "プラットフォーム"],
    "Tiendas": ["Shops", "Boutiques", "Shops", "ネットショップ"],
    "Apps": ["Apps", "Applis", "Apps", "アプリ"],
    "Corporativas": ["Corporate", "Vitrines", "Unternehmensseiten", "コーポレート"],
    "Landings": ["Landing pages", "Landing pages", "Landingpages", "ランディングページ"],
    "Portfolios": ["Portfolios", "Portfolios", "Portfolios", "ポートフォリオ"],
    "Otros": ["Other", "Autres", "Sonstige", "その他"],
    "Dos caminos, una misma pieza.": ["Two paths, one same piece.", "Deux options, un même soin.", "Zwei Wege, ein Anspruch.", "選択肢は2つ、品質はひとつ。"],
    "Elige según tu presupuesto y tus plazos. Las dos opciones se construyen con el mismo cuidado.": [
      "Choose based on your budget and timeline. Both options are built with the same care.",
      "Choisissez selon votre budget et vos délais. Les deux options sont réalisées avec le même soin.",
      "Wählen Sie nach Budget und Zeitplan. Beide Optionen entstehen mit derselben Sorgfalt.",
      "ご予算とスケジュールに合わせてお選びください。どちらも同じ丁寧さで制作します。"],
    "Camino A · Recomendado para negocios": ["Path A · Recommended for businesses", "Option A · Recommandée pour les entreprises", "Weg A · Empfohlen für Unternehmen", "プランA · ビジネスにおすすめ"],
    "desde · + IVA · landing a medida": ["from · + VAT · custom landing page", "à partir de · HT · landing page sur mesure", "ab · zzgl. MwSt. · Landingpage nach Maß", "〜 · 税別 · オーダーメイドのLP"],
    "Diseñamos y desarrollamos tu web desde cero, pensada para tu negocio y tus clientes.": [
      "We design and build your website from scratch, tailored to your business and your customers.",
      "Nous concevons et développons votre site de A à Z, pensé pour votre activité et vos clients.",
      "Wir gestalten und entwickeln Ihre Website von Grund auf – zugeschnitten auf Ihr Unternehmen und Ihre Kunden.",
      "ビジネスとお客様に合わせて、Webサイトをゼロから設計・開発します。"],
    "Diseño exclusivo con tu identidad": ["Exclusive design with your identity", "Design exclusif à votre image", "Exklusives Design in Ihrer Identität", "ブランドに合わせた専用デザイン"],
    "Presupuesto cerrado por fases": ["Fixed quote by phases", "Devis ferme par étapes", "Festpreis nach Phasen", "フェーズごとの確定見積もり"],
    "Un único interlocutor de principio a fin": ["A single point of contact from start to finish", "Un seul interlocuteur du début à la fin", "Ein Ansprechpartner von Anfang bis Ende", "最初から最後まで同じ担当者"],
    "Rendimiento, accesibilidad y SEO técnico de serie": ["Performance, accessibility and technical SEO as standard", "Performance, accessibilité et SEO technique inclus", "Performance, Barrierefreiheit und technisches SEO serienmäßig", "パフォーマンス、アクセシビリティ、テクニカルSEOを標準装備"],
    "o": ["or", "ou", "oder", "または"],
    "mismo cuidado": ["same care", "même soin", "gleiche Sorgfalt", "同じ丁寧さ"],
    "Camino B · Rápido y económico": ["Path B · Fast and affordable", "Option B · Rapide et économique", "Weg B · Schnell und günstig", "プランB · 速くて手頃"],
    "Plantilla web": ["Website template", "Modèle de site", "Website-Vorlage", "Webテンプレート"],
    "desde · + IVA · instalación desde 250 €": ["from · + VAT · setup from €250", "à partir de · HT · installation dès 250 €", "ab · zzgl. MwSt. · Einrichtung ab 250 €", "〜 · 税別 · 導入代行 250 €〜"],
    "Elige un diseño probado, cambia textos e imágenes y publica en días, no en semanas.": [
      "Pick a proven design, change the text and images, and launch in days, not weeks.",
      "Choisissez un design éprouvé, changez les textes et les images, et publiez en quelques jours, pas en semaines.",
      "Wählen Sie ein bewährtes Design, ändern Sie Texte und Bilder und gehen Sie in Tagen statt Wochen online.",
      "実績あるデザインを選び、文章と画像を差し替えるだけ。数週間ではなく数日で公開できます。"],
    "Precio cerrado desde el primer día": ["Fixed price from day one", "Prix fixe dès le premier jour", "Festpreis ab dem ersten Tag", "初日から確定価格"],
    "Modo claro y oscuro, adaptada a móvil": ["Light and dark mode, mobile-ready", "Mode clair et sombre, adapté au mobile", "Heller und dunkler Modus, für Mobilgeräte optimiert", "ライト/ダークモード、スマホ対応"],
    "Instalación y personalización opcionales": ["Optional setup and customisation", "Installation et personnalisation en option", "Einrichtung und Anpassung optional", "導入とカスタマイズはオプション"],
    "Código limpio que te pertenece": ["Clean code that belongs to you", "Un code propre qui vous appartient", "Sauberer Code, der Ihnen gehört", "あなたのものになる、きれいなコード"],
    "Lo esencial, bien hecho.": ["The essentials, done well.", "L’essentiel, bien fait.", "Das Wesentliche, gut gemacht.", "大切なことを、確かに。"],
    "Un solo equipo para el diseño, el desarrollo y el mantenimiento. Sin intermediarios.": [
      "One team for design, development and maintenance. No middlemen.",
      "Une seule équipe pour le design, le développement et la maintenance. Sans intermédiaires.",
      "Ein Team für Design, Entwicklung und Wartung. Ohne Zwischenhändler.",
      "デザイン、開発、保守までひとつのチームで。仲介はありません。"],
    "Webs corporativas": ["Corporate websites", "Sites vitrines", "Unternehmenswebsites", "コーポレートサイト"],
    "Webs que explican lo que haces y convierten visitas en clientes.": ["Websites that explain what you do and turn visits into customers.", "Des sites qui expliquent ce que vous faites et transforment les visites en clients.", "Websites, die erklären, was Sie tun, und Besucher zu Kunden machen.", "事業内容を伝え、訪問者をお客様に変えるWebサイト。"],
    "Tiendas online": ["Online shops", "Boutiques en ligne", "Onlineshops", "ネットショップ"],
    "Tiendas rápidas, fáciles de gestionar y preparadas para vender.": ["Fast shops, easy to manage and ready to sell.", "Des boutiques rapides, faciles à gérer et prêtes à vendre.", "Schnelle Shops, einfach zu verwalten und bereit zum Verkaufen.", "高速で管理しやすく、すぐに販売できるネットショップ。"],
    "Landing pages": ["Landing pages", "Landing pages", "Landingpages", "ランディングページ"],
    "Una página, un objetivo, resultados medibles.": ["One page, one goal, measurable results.", "Une page, un objectif, des résultats mesurables.", "Eine Seite, ein Ziel, messbare Ergebnisse.", "1ページ、1つの目的、測定できる成果。"],
    "Apps móviles": ["Mobile apps", "Applications mobiles", "Mobile Apps", "モバイルアプリ"],
    "Aplicaciones nativas y multiplataforma con experiencia de primer nivel.": ["Native and cross-platform apps with a first-class experience.", "Des applications natives et multiplateformes avec une expérience de premier ordre.", "Native und plattformübergreifende Apps mit erstklassiger Nutzererfahrung.", "一流の体験を届けるネイティブ／クロスプラットフォームアプリ。"],
    "Software a medida": ["Custom software", "Logiciels sur mesure", "Individualsoftware", "受託ソフトウェア開発"],
    "Software que se adapta a tu proceso, no al revés.": ["Software that fits your process, not the other way round.", "Un logiciel qui s’adapte à vos processus, pas l’inverse.", "Software, die sich Ihren Abläufen anpasst – nicht umgekehrt.", "業務に合わせるソフトウェア。その逆ではなく。"],
    "Automatizaciones e integraciones": ["Automations and integrations", "Automatisations et intégrations", "Automatisierungen und Integrationen", "自動化とシステム連携"],
    "Tus herramientas, conectadas. Menos tareas repetitivas, menos errores.": ["Your tools, connected. Fewer repetitive tasks, fewer mistakes.", "Vos outils, connectés. Moins de tâches répétitives, moins d’erreurs.", "Ihre Tools, verbunden. Weniger Routinearbeit, weniger Fehler.", "ツールをつなげて、繰り返し作業もミスも減らします。"],
    "Plantillas listas para publicar.": ["Templates ready to launch.", "Des modèles prêts à publier.", "Vorlagen, bereit zur Veröffentlichung.", "すぐに公開できるテンプレート。"],
    "Diseños probados para los casos más comunes. Tú pones el contenido; si quieres, nosotros la instalamos.": [
      "Proven designs for the most common cases. You add the content; if you like, we set it up.",
      "Des designs éprouvés pour les cas les plus courants. Vous apportez le contenu ; si vous le souhaitez, nous l’installons.",
      "Bewährte Designs für die häufigsten Fälle. Sie liefern die Inhalte – auf Wunsch richten wir alles ein.",
      "よくある用途に合わせた実績あるデザイン。コンテンツはお客様が用意し、ご希望なら導入は私たちが行います。"],
    "Ver todas las plantillas": ["See all templates", "Voir tous les modèles", "Alle Vorlagen ansehen", "すべてのテンプレートを見る"],
    "Plantillas anteriores": ["Previous templates", "Modèles précédents", "Vorherige Vorlagen", "前のテンプレート"],
    "Más plantillas": ["More templates", "Plus de modèles", "Weitere Vorlagen", "次のテンプレート"],
    "Sin improvisación. Pieza a pieza.": ["No improvising. Piece by piece.", "Sans improvisation. Pièce par pièce.", "Ohne Improvisation. Stück für Stück.", "行き当たりばったりはなし。ひとつずつ確実に。"],
    "Fases claras y entregables claros. Cada paso encaja con el anterior, como las teselas de nuestro logo.": [
      "Clear phases and clear deliverables. Each step fits the one before, like the tiles in our logo.",
      "Des étapes claires et des livrables clairs. Chaque étape s’emboîte avec la précédente, comme les tesselles de notre logo.",
      "Klare Phasen, klare Ergebnisse. Jeder Schritt fügt sich an den vorherigen – wie die Kacheln unseres Logos.",
      "明確なフェーズと明確な成果物。ロゴのタイルのように、各ステップが前のステップにぴたりと重なります。"],
    "Fase 01": ["Phase 01", "Étape 01", "Phase 01", "フェーズ01"],
    "Fase 02": ["Phase 02", "Étape 02", "Phase 02", "フェーズ02"],
    "Fase 03": ["Phase 03", "Étape 03", "Phase 03", "フェーズ03"],
    "Fase 04": ["Phase 04", "Étape 04", "Phase 04", "フェーズ04"],
    "Descubrimiento": ["Discovery", "Découverte", "Analyse", "ヒアリング"],
    "Entendemos tu negocio, tus clientes y el objetivo de la web. Recibes un presupuesto cerrado.": [
      "We get to know your business, your customers and the website’s goal. You receive a fixed quote.",
      "Nous comprenons votre activité, vos clients et l’objectif du site. Vous recevez un devis ferme.",
      "Wir verstehen Ihr Geschäft, Ihre Kunden und das Ziel der Website. Sie erhalten ein Festpreisangebot.",
      "ビジネス、お客様、Webサイトの目的を理解し、確定見積もりをお送りします。"],
    "Diseño": ["Design", "Design", "Design", "デザイン"],
    "Diseñamos las pantallas clave y las revisamos contigo antes de escribir código.": [
      "We design the key screens and review them with you before writing any code.",
      "Nous concevons les écrans clés et les validons avec vous avant d’écrire du code.",
      "Wir gestalten die wichtigsten Screens und stimmen sie mit Ihnen ab, bevor wir Code schreiben.",
      "主要な画面をデザインし、コードを書く前に一緒に確認します。"],
    "Desarrollo": ["Development", "Développement", "Entwicklung", "開発"],
    "Construimos la web con tecnología actual. Puedes seguir el avance en todo momento.": [
      "We build the website with modern technology. You can follow progress at any time.",
      "Nous développons le site avec des technologies actuelles. Vous suivez l’avancement à tout moment.",
      "Wir bauen die Website mit aktueller Technologie. Sie können den Fortschritt jederzeit verfolgen.",
      "最新の技術で構築します。進捗はいつでもご確認いただけます。"],
    "Lanzamiento": ["Launch", "Lancement", "Launch", "公開"],
    "Publicamos, medimos rendimiento y te enseñamos a gestionarla. Seguimos a tu lado.": [
      "We launch, measure performance and show you how to manage it. We stay by your side.",
      "Nous publions, mesurons les performances et vous apprenons à le gérer. Nous restons à vos côtés.",
      "Wir veröffentlichen, messen die Performance und zeigen Ihnen die Verwaltung. Wir bleiben an Ihrer Seite.",
      "公開後はパフォーマンスを測定し、運用方法をお伝えします。その後もサポートします。"],
    "Producto propio": ["Our own product", "Produit maison", "Eigenes Produkt", "自社プロダクト"],
    "Creamos productos propios. Por eso entendemos los tuyos.": ["We build our own products. That’s why we understand yours.", "Nous créons nos propres produits. C’est pourquoi nous comprenons les vôtres.", "Wir entwickeln eigene Produkte. Deshalb verstehen wir Ihre.", "自社プロダクトを作っているから、あなたのプロダクトもわかります。"],
    "FinaPocket es nuestra app de finanzas personales y familiares. Lanzar y mantener nuestro propio software nos enseña lo que de verdad importa en el tuyo.": [
      "FinaPocket is our personal and family finance app. Launching and maintaining our own software teaches us what really matters in yours.",
      "FinaPocket est notre application de finances personnelles et familiales. Lancer et maintenir notre propre logiciel nous apprend ce qui compte vraiment dans le vôtre.",
      "FinaPocket ist unsere App für persönliche und Familienfinanzen. Eigene Software zu starten und zu pflegen zeigt uns, worauf es bei Ihrer wirklich ankommt.",
      "FinaPocket は個人・家族向けの家計管理アプリです。自社ソフトウェアを公開・運用する経験から、本当に大切なことを学んでいます。"],
    "En desarrollo": ["In development", "En développement", "In Entwicklung", "開発中"],
    "Este mes": ["This month", "Ce mois-ci", "Diesen Monat", "今月"],
    "8 % menos en ocio": ["8% less on leisure", "8 % de moins en loisirs", "8 % weniger für Freizeit", "レジャー費 8% 減"],
    "Hogar": ["Home", "Maison", "Haushalt", "住まい"],
    "Comida": ["Food", "Alimentation", "Essen", "食費"],
    "Ocio": ["Leisure", "Loisirs", "Freizeit", "レジャー"],
    "Ahorro": ["Savings", "Épargne", "Sparen", "貯蓄"],
    "Antes de empezar.": ["Before we start.", "Avant de commencer.", "Bevor wir starten.", "始める前に。"],
    "Lo que más nos preguntan. ¿Te queda alguna duda?": ["What people ask us most. Still have questions?", "Les questions les plus fréquentes. Encore un doute ?", "Was uns am häufigsten gefragt wird. Noch Fragen?", "よくいただくご質問です。ほかにご不明な点は？"],
    "Escríbenos": ["Write to us", "Écrivez-nous", "Schreiben Sie uns", "お問い合わせ"],
    "¿Cuánto cuesta una web a medida?": ["How much does a custom website cost?", "Combien coûte un site sur mesure ?", "Was kostet eine Website nach Maß?", "オーダーメイドのWebサイトはいくらですか？"],
    "Depende del número de páginas y funciones. Tras una primera conversación recibes un presupuesto cerrado por fases, sin sorpresas.": [
      "It depends on the number of pages and features. After a first conversation you receive a fixed quote by phases, with no surprises.",
      "Cela dépend du nombre de pages et de fonctionnalités. Après un premier échange, vous recevez un devis ferme par étapes, sans surprise.",
      "Das hängt von der Anzahl der Seiten und Funktionen ab. Nach einem ersten Gespräch erhalten Sie ein Festpreisangebot nach Phasen – ohne Überraschungen.",
      "ページ数と機能によって異なります。最初のご相談のあと、フェーズごとの確定見積もりをお送りします。追加費用の心配はありません。"],
    "¿Cuánto se tarda?": ["How long does it take?", "Combien de temps faut-il ?", "Wie lange dauert es?", "どのくらいの期間がかかりますか？"],
    "Una plantilla puede estar publicada en pocos días. Una web a medida suele llevar varias semanas; te damos un calendario realista desde el principio.": [
      "A template can be live in a few days. A custom website usually takes several weeks; we give you a realistic schedule from the start.",
      "Un modèle peut être en ligne en quelques jours. Un site sur mesure prend généralement plusieurs semaines ; nous vous donnons un calendrier réaliste dès le départ.",
      "Eine Vorlage kann in wenigen Tagen online sein. Eine Website nach Maß dauert meist einige Wochen; Sie bekommen von Anfang an einen realistischen Zeitplan.",
      "テンプレートなら数日で公開できます。オーダーメイドは通常数週間かかり、最初に現実的なスケジュールをお伝えします。"],
    "¿De quién es el código y el diseño?": ["Who owns the code and the design?", "À qui appartiennent le code et le design ?", "Wem gehören Code und Design?", "コードとデザインは誰のものですか？"],
    "Tuyo. Lo entregado te pertenece según las condiciones del contrato.": ["You. Everything delivered belongs to you under the terms of the contract.", "À vous. Tout ce qui est livré vous appartient selon les conditions du contrat.", "Ihnen. Alles Gelieferte gehört Ihnen gemäß den Vertragsbedingungen.", "お客様のものです。納品物は契約条件に基づきお客様に帰属します。"],
    "¿Puedo editar la web yo mismo?": ["Can I edit the website myself?", "Puis-je modifier le site moi-même ?", "Kann ich die Website selbst bearbeiten?", "自分でWebサイトを編集できますか？"],
    "Sí, puedes cambiar textos e imágenes cuando quieras. Y si prefieres no preocuparte, con el mantenimiento nos encargamos nosotros.": [
      "Yes, you can change text and images whenever you like. And if you’d rather not worry about it, our maintenance plan has you covered.",
      "Oui, vous pouvez changer les textes et les images quand vous voulez. Et si vous préférez ne pas vous en soucier, la maintenance s’en charge.",
      "Ja, Sie können Texte und Bilder jederzeit ändern. Und wenn Sie sich nicht darum kümmern möchten, übernehmen wir das mit der Wartung.",
      "はい、文章や画像はいつでも変更できます。手間をかけたくない場合は、保守プランで私たちが対応します。"],
    "¿Ofrecéis mantenimiento?": ["Do you offer maintenance?", "Proposez-vous la maintenance ?", "Bieten Sie Wartung an?", "保守サービスはありますか？"],
    "Sí. Podemos encargarnos de actualizaciones, copias de seguridad y mejoras continuas.": ["Yes. We can take care of updates, backups and ongoing improvements.", "Oui. Nous pouvons gérer les mises à jour, les sauvegardes et les améliorations continues.", "Ja. Wir kümmern uns um Updates, Backups und laufende Verbesserungen.", "はい。アップデート、バックアップ、継続的な改善を承ります。"],
    "Hablemos": ["Let’s talk", "Parlons-en", "Lassen Sie uns reden", "ご相談ください"],
    "¿Encajamos": ["Are we a fit", "On se lance", "Passen wir zusammen", "ご一緒しませんか"],
    "Cuéntanos tu proyecto. Te respondemos con una propuesta clara y un presupuesto cerrado.": [
      "Tell us about your project. We’ll reply with a clear proposal and a fixed quote.",
      "Parlez-nous de votre projet. Nous vous répondons avec une proposition claire et un devis ferme.",
      "Erzählen Sie uns von Ihrem Projekt. Wir antworten mit einem klaren Vorschlag und einem Festpreisangebot.",
      "プロジェクトについてお聞かせください。明確なご提案と確定見積もりでお返事します。"],

    /* Plantillas (data.js) */
    "corporativa": ["corporate", "vitrine", "Unternehmen", "コーポレート"],
    "portfolio": ["portfolio", "portfolio", "Portfolio", "ポートフォリオ"],
    "landing": ["landing", "landing", "Landingpage", "LP"],
    "negocio": ["local business", "commerce local", "Lokales Geschäft", "店舗"],
    "tienda": ["shop", "boutique", "Shop", "ネットショップ"],
    "Web corporativa de 5 páginas para pymes y autónomos.": ["5-page corporate website for small businesses and freelancers.", "Site vitrine de 5 pages pour PME et indépendants.", "5-seitige Unternehmenswebsite für KMU und Selbstständige.", "中小企業・個人事業主向けの5ページ構成コーポレートサイト。"],
    "5 páginas editables": ["5 editable pages", "5 pages modifiables", "5 bearbeitbare Seiten", "編集できる5ページ"],
    "Modo claro y oscuro": ["Light and dark mode", "Mode clair et sombre", "Heller und dunkler Modus", "ライト/ダークモード"],
    "Formulario de contacto": ["Contact form", "Formulaire de contact", "Kontaktformular", "お問い合わせフォーム"],
    "SEO técnico base": ["Basic technical SEO", "SEO technique de base", "Technisches Basis-SEO", "基本的なテクニカルSEO"],
    "Portfolio para creativos, fotógrafos y estudios.": ["Portfolio for creatives, photographers and studios.", "Portfolio pour créatifs, photographes et studios.", "Portfolio für Kreative, Fotografen und Studios.", "クリエイター、写真家、スタジオ向けのポートフォリオ。"],
    "Galería filtrable": ["Filterable gallery", "Galerie filtrable", "Filterbare Galerie", "絞り込みできるギャラリー"],
    "Fichas de proyecto": ["Project pages", "Fiches projet", "Projektseiten", "プロジェクト詳細ページ"],
    "Página «Sobre mí»": ["“About me” page", "Page « À propos »", "„Über mich“-Seite", "自己紹介ページ"],
    "Carga optimizada de imágenes": ["Optimised image loading", "Chargement optimisé des images", "Optimiertes Laden von Bildern", "画像の読み込みを最適化"],
    "Landing page de un objetivo para productos y servicios.": ["Single-goal landing page for products and services.", "Landing page à objectif unique pour produits et services.", "Landingpage mit einem Ziel für Produkte und Dienstleistungen.", "商品・サービス向け、目的をひとつに絞ったLP。"],
    "1 página por secciones": ["1 page in sections", "1 page en sections", "1 Seite in Abschnitten", "セクション構成の1ページ"],
    "Lista de espera": ["Waiting list", "Liste d’attente", "Warteliste", "ウェイティングリスト"],
    "Preguntas frecuentes": ["FAQ", "Questions fréquentes", "Häufige Fragen", "よくある質問"],
    "Analítica sin cookies": ["Cookie-free analytics", "Statistiques sans cookies", "Cookiefreie Analyse", "Cookie不要のアクセス解析"],
    "Web para restaurantes y cafeterías con carta y reservas.": ["Website for restaurants and cafés with menu and bookings.", "Site pour restaurants et cafés avec carte et réservations.", "Website für Restaurants und Cafés mit Speisekarte und Reservierungen.", "メニューと予約機能付きの飲食店・カフェ向けサイト。"],
    "Carta editable": ["Editable menu", "Carte modifiable", "Bearbeitbare Speisekarte", "編集できるメニュー"],
    "Horarios y mapa": ["Opening hours and map", "Horaires et plan", "Öffnungszeiten und Karte", "営業時間と地図"],
    "Enlace a reservas": ["Booking link", "Lien de réservation", "Link zur Reservierung", "予約ページへのリンク"],
    "Optimizada para móvil": ["Mobile-optimised", "Optimisé pour le mobile", "Für Mobilgeräte optimiert", "スマホに最適化"],
    "Web para profesionales de salud, bienestar y asesorías.": ["Website for health, wellness and consultancy professionals.", "Site pour professionnels de santé, bien-être et conseil.", "Website für Fachleute aus Gesundheit, Wellness und Beratung.", "医療・ウェルネス・士業の専門家向けサイト。"],
    "Servicios y tarifas": ["Services and rates", "Services et tarifs", "Leistungen und Preise", "サービスと料金"],
    "Equipo": ["Team", "Équipe", "Team", "チーム紹介"],
    "Solicitud de cita": ["Appointment requests", "Demande de rendez-vous", "Terminanfrage", "予約リクエスト"],
    "Textos legales base": ["Basic legal texts", "Mentions légales de base", "Rechtliche Basistexte", "基本的な法的表記"],
    "Tienda online pequeña, lista para conectar pagos.": ["Small online shop, ready to connect payments.", "Petite boutique en ligne, prête à connecter les paiements.", "Kleiner Onlineshop, bereit für die Zahlungsanbindung.", "決済連携にすぐ対応できる小規模ネットショップ。"],
    "Catálogo y ficha de producto": ["Catalogue and product pages", "Catalogue et fiches produit", "Katalog und Produktseiten", "商品一覧と商品ページ"],
    "Carrito": ["Cart", "Panier", "Warenkorb", "カート"],
    "Pagos con Stripe": ["Payments with Stripe", "Paiements avec Stripe", "Zahlungen mit Stripe", "Stripe決済"],
    "Gestión sencilla": ["Easy management", "Gestion simple", "Einfache Verwaltung", "かんたん管理"],

    /* Página de plantillas */
    "Plantillas web listas para publicar.": ["Website templates ready to launch.", "Des modèles de sites prêts à publier.", "Website-Vorlagen, bereit zur Veröffentlichung.", "すぐに公開できるWebテンプレート。"],
    "Diseños probados, rápidos y accesibles. Compra la plantilla, o pídenos que la instalemos y la adaptemos a tu marca.": [
      "Proven, fast and accessible designs. Buy the template, or ask us to set it up and adapt it to your brand.",
      "Des designs éprouvés, rapides et accessibles. Achetez le modèle, ou demandez-nous de l’installer et de l’adapter à votre marque.",
      "Bewährte, schnelle und barrierearme Designs. Kaufen Sie die Vorlage – oder wir richten sie ein und passen sie an Ihre Marke an.",
      "実績があり、高速でアクセシブルなデザイン。テンプレートを購入するか、導入とブランドに合わせた調整をご依頼ください。"],
    "Filtrar plantillas": ["Filter templates", "Filtrer les modèles", "Vorlagen filtern", "テンプレートを絞り込む"],
    "Todas": ["All", "Tous", "Alle", "すべて"],
    "Portfolio": ["Portfolio", "Portfolio", "Portfolio", "ポートフォリオ"],
    "Landing": ["Landing", "Landing", "Landingpage", "LP"],
    "Negocio local": ["Local business", "Commerce local", "Lokales Geschäft", "店舗・事業者"],
    "Tienda": ["Shop", "Boutique", "Shop", "ネットショップ"],
    "Rápidas de serie": ["Fast by default", "Rapides par défaut", "Schnell ab Werk", "標準で高速"],
    "Sin dependencias innecesarias. Pensadas para cargar en menos de 2 segundos.": ["No unnecessary dependencies. Built to load in under 2 seconds.", "Aucune dépendance inutile. Conçus pour se charger en moins de 2 secondes.", "Keine unnötigen Abhängigkeiten. Gebaut, um in unter 2 Sekunden zu laden.", "不要な依存関係なし。2秒以内の表示を目指して設計。"],
    "Fáciles de adaptar": ["Easy to adapt", "Faciles à adapter", "Leicht anpassbar", "カスタマイズしやすい"],
    "Colores, tipografías y textos centralizados para cambiarlos en minutos.": ["Colours, fonts and text in one place, so you can change them in minutes.", "Couleurs, typographies et textes centralisés pour les modifier en quelques minutes.", "Farben, Schriften und Texte zentral gebündelt – in Minuten geändert.", "色・フォント・文章を一元管理し、数分で変更できます。"],
    "Instalación opcional": ["Optional setup", "Installation en option", "Optionale Einrichtung", "導入代行（オプション）"],
    "Si lo prefieres, la publicamos y la adaptamos a tu marca por un precio cerrado: desde 250 € + IVA.": [
      "If you prefer, we launch it and adapt it to your brand for a fixed price: from €250 + VAT.",
      "Si vous préférez, nous la publions et l’adaptons à votre marque pour un prix fixe : à partir de 250 € HT.",
      "Auf Wunsch veröffentlichen wir sie und passen sie zum Festpreis an Ihre Marke an: ab 250 € zzgl. MwSt.",
      "ご希望なら、確定料金で公開とブランドに合わせた調整を行います：250 €〜（税別）。"],

    /* Encargar */
    "Cuéntanos tu proyecto.": ["Tell us about your project.", "Parlez-nous de votre projet.", "Erzählen Sie uns von Ihrem Projekt.", "プロジェクトについてお聞かせください。"],
    "Tres pasos, unos 2 minutos. Te respondemos con una propuesta clara y un presupuesto cerrado.": [
      "Three steps, about 2 minutes. We’ll reply with a clear proposal and a fixed quote.",
      "Trois étapes, environ 2 minutes. Nous vous répondons avec une proposition claire et un devis ferme.",
      "Drei Schritte, etwa 2 Minuten. Wir antworten mit einem klaren Vorschlag und einem Festpreisangebot.",
      "3ステップ、約2分。明確なご提案と確定見積もりでお返事します。"],
    "No rellenar:": ["Do not fill in:", "Ne pas remplir :", "Nicht ausfüllen:", "入力しないでください："],
    "¿Qué necesitas?": ["What do you need?", "De quoi avez-vous besoin ?", "Was brauchen Sie?", "何が必要ですか？"],
    "Tipo de proyecto": ["Project type", "Type de projet", "Projektart", "プロジェクトの種類"],
    "Web corporativa": ["Corporate website", "Site vitrine", "Unternehmenswebsite", "コーポレートサイト"],
    "Presentar tu negocio": ["Present your business", "Présenter votre activité", "Ihr Unternehmen präsentieren", "事業を紹介する"],
    "Tienda online": ["Online shop", "Boutique en ligne", "Onlineshop", "ネットショップ"],
    "Vender por internet": ["Sell online", "Vendre en ligne", "Online verkaufen", "オンラインで販売する"],
    "Landing page": ["Landing page", "Landing page", "Landingpage", "ランディングページ"],
    "Una página, un objetivo": ["One page, one goal", "Une page, un objectif", "Eine Seite, ein Ziel", "1ページ、1つの目的"],
    "Plantilla": ["Template", "Modèle", "Vorlage", "テンプレート"],
    "Instalada y adaptada": ["Set up and adapted", "Installé et adapté", "Eingerichtet und angepasst", "導入とカスタマイズ"],
    "App móvil": ["Mobile app", "Application mobile", "Mobile App", "モバイルアプリ"],
    "Android / iOS": ["Android / iOS", "Android / iOS", "Android / iOS", "Android / iOS"],
    "Procesos internos": ["Internal processes", "Processus internes", "Interne Abläufe", "社内業務"],
    "Elige una opción para continuar.": ["Choose an option to continue.", "Choisissez une option pour continuer.", "Wählen Sie eine Option, um fortzufahren.", "続けるにはいずれかを選択してください。"],
    "Plantilla elegida": ["Chosen template", "Modèle choisi", "Gewählte Vorlage", "選んだテンプレート"],
    "Aún no lo sé": ["Not sure yet", "Je ne sais pas encore", "Weiß ich noch nicht", "まだ決めていない"],
    "Detalles del proyecto": ["Project details", "Détails du projet", "Projektdetails", "プロジェクトの詳細"],
    "Cuéntanos tu idea": ["Tell us your idea", "Décrivez votre idée", "Beschreiben Sie Ihre Idee", "アイデアをお聞かせください"],
    "A qué se dedica tu negocio, qué quieres conseguir con la web y si tienes alguna referencia.": [
      "What your business does, what you want to achieve with the website and any references you like.",
      "Ce que fait votre entreprise, ce que vous voulez obtenir avec le site et vos éventuelles références.",
      "Was Ihr Unternehmen macht, was Sie mit der Website erreichen möchten und ob Sie Referenzen haben.",
      "事業内容、Webサイトで実現したいこと、参考にしたいサイトなどがあればご記入ください。"],
    "Con 3 o 4 frases es suficiente.": ["3 or 4 sentences are enough.", "3 ou 4 phrases suffisent.", "3 oder 4 Sätze genügen.", "3〜4文で十分です。"],
    "Cuéntanos al menos un poco sobre el proyecto.": ["Tell us at least a little about the project.", "Dites-nous au moins quelques mots sur le projet.", "Erzählen Sie uns wenigstens ein wenig über das Projekt.", "プロジェクトについて少しだけでもご記入ください。"],
    "Funciones que necesitas": ["Features you need", "Fonctionnalités nécessaires", "Benötigte Funktionen", "必要な機能"],
    "Blog": ["Blog", "Blog", "Blog", "ブログ"],
    "Reservas / citas": ["Bookings / appointments", "Réservations / rendez-vous", "Reservierungen / Termine", "予約"],
    "Pagos online": ["Online payments", "Paiements en ligne", "Onlinezahlungen", "オンライン決済"],
    "Varios idiomas": ["Multiple languages", "Plusieurs langues", "Mehrsprachig", "多言語対応"],
    "Área de clientes": ["Customer area", "Espace client", "Kundenbereich", "会員ページ"],
    "Integraciones": ["Integrations", "Intégrations", "Integrationen", "外部連携"],
    "Presupuesto aproximado": ["Approximate budget", "Budget approximatif", "Ungefähres Budget", "おおよそのご予算"],
    "Prefiero no decirlo": ["I’d rather not say", "Je préfère ne pas le dire", "Möchte ich nicht sagen", "回答しない"],
    "Menos de 1.000 €": ["Under €1,000", "Moins de 1 000 €", "Unter 1.000 €", "1,000 € 未満"],
    "1.000 € – 3.000 €": ["€1,000 – €3,000", "1 000 € – 3 000 €", "1.000 € – 3.000 €", "1,000 € – 3,000 €"],
    "3.000 € – 8.000 €": ["€3,000 – €8,000", "3 000 € – 8 000 €", "3.000 € – 8.000 €", "3,000 € – 8,000 €"],
    "Más de 8.000 €": ["Over €8,000", "Plus de 8 000 €", "Über 8.000 €", "8,000 € 以上"],
    "¿Para cuándo?": ["By when?", "Pour quand ?", "Bis wann?", "ご希望の時期は？"],
    "Sin fecha fija": ["No fixed date", "Pas de date fixe", "Kein festes Datum", "特に決まっていない"],
    "Lo antes posible": ["As soon as possible", "Dès que possible", "So bald wie möglich", "できるだけ早く"],
    "En 1 – 2 meses": ["In 1–2 months", "Dans 1 à 2 mois", "In 1–2 Monaten", "1〜2か月以内"],
    "En 3 meses o más": ["In 3 months or more", "Dans 3 mois ou plus", "In 3 Monaten oder später", "3か月以上先"],
    "Tus datos": ["Your details", "Vos coordonnées", "Ihre Angaben", "お客様情報"],
    "Nombre": ["Name", "Nom", "Name", "お名前"],
    "Escribe tu nombre.": ["Enter your name.", "Indiquez votre nom.", "Geben Sie Ihren Namen ein.", "お名前を入力してください。"],
    "Email": ["Email", "E-mail", "E-Mail", "メールアドレス"],
    "Revisa el email: parece incompleto.": ["Check your email: it looks incomplete.", "Vérifiez l’e-mail : il semble incomplet.", "Prüfen Sie die E-Mail-Adresse: Sie scheint unvollständig.", "メールアドレスをご確認ください。不完全なようです。"],
    "Empresa o proyecto": ["Company or project", "Entreprise ou projet", "Firma oder Projekt", "会社名・プロジェクト名"],
    "Teléfono": ["Phone", "Téléphone", "Telefon", "電話番号"],
    "He leído y acepto la": ["I have read and accept the", "J’ai lu et j’accepte la", "Ich habe die", "私は"],
    "política de privacidad": ["privacy policy", "politique de confidentialité", "Datenschutzerklärung", "プライバシーポリシー"],
    ". Usaremos tus datos solo para responder a tu solicitud.": [". We’ll only use your details to reply to your request.", ". Vos données ne serviront qu’à répondre à votre demande.", " gelesen und akzeptiere sie. Wir nutzen Ihre Daten nur, um Ihre Anfrage zu beantworten.", "を読み、同意します。ご入力いただいた情報は、お問い合わせへの返信にのみ使用します。"],
    "Necesitamos tu consentimiento para responderte.": ["We need your consent to reply to you.", "Nous avons besoin de votre consentement pour vous répondre.", "Wir benötigen Ihre Einwilligung, um Ihnen zu antworten.", "返信するには同意が必要です。"],
    "Atrás": ["Back", "Retour", "Zurück", "戻る"],
    "Continuar": ["Continue", "Continuer", "Weiter", "次へ"],
    "Enviar solicitud": ["Send request", "Envoyer la demande", "Anfrage senden", "送信する"],
    "Qué pasa después": ["What happens next", "Et ensuite ?", "Wie es weitergeht", "送信後の流れ"],
    "Leemos tu caso y te escribimos en 1 o 2 días laborables.": ["We read your request and get back to you within 1 or 2 working days.", "Nous étudions votre demande et vous écrivons sous 1 à 2 jours ouvrés.", "Wir lesen Ihre Anfrage und melden uns innerhalb von 1–2 Werktagen.", "内容を確認し、1〜2営業日以内にご連絡します。"],
    "Hacemos una llamada corta para resolver dudas.": ["We have a short call to answer any questions.", "Nous faisons un court appel pour répondre à vos questions.", "Wir klären offene Fragen in einem kurzen Gespräch.", "短い通話で疑問点を解消します。"],
    "Recibes un presupuesto cerrado por fases.": ["You receive a fixed quote by phases.", "Vous recevez un devis ferme par étapes.", "Sie erhalten ein Festpreisangebot nach Phasen.", "フェーズごとの確定見積もりをお送りします。"],
    "¿Prefieres escribirnos?": ["Prefer to email us?", "Vous préférez nous écrire ?", "Lieber per E-Mail?", "メールでのご連絡がよろしいですか？"],

    /* Gracias */
    "Solicitud enviada.": ["Request sent.", "Demande envoyée.", "Anfrage gesendet.", "送信しました。"],
    "Gracias. Leemos tu caso y te escribimos en 1 o 2 días laborables.": ["Thank you. We’ll read your request and get back to you within 1 or 2 working days.", "Merci. Nous étudions votre demande et vous écrivons sous 1 à 2 jours ouvrés.", "Danke. Wir lesen Ihre Anfrage und melden uns innerhalb von 1–2 Werktagen.", "ありがとうございます。内容を確認し、1〜2営業日以内にご連絡します。"],
    "Volver al inicio": ["Back to home", "Retour à l’accueil", "Zur Startseite", "ホームに戻る"],

    /* Legal */
    "Información legal": ["Legal information", "Informations légales", "Rechtliche Hinweise", "法的情報"],
    "Textos pendientes. Deben redactarse con los datos reales del titular (nombre, NIF, domicilio) antes de publicar la web.": [
      "Texts pending. They must be written with the owner’s real details (name, tax ID, address) before the website is published.",
      "Textes en attente. Ils doivent être rédigés avec les données réelles du titulaire (nom, n° fiscal, adresse) avant la publication du site.",
      "Texte ausstehend. Sie müssen vor der Veröffentlichung mit den echten Daten des Inhabers (Name, Steuernummer, Anschrift) verfasst werden.",
      "準備中の文章です。公開前に運営者の正式な情報（氏名、税番号、住所）で作成する必要があります。"],
    "Titular:": ["Owner:", "Titulaire :", "Inhaber:", "運営者："],
    "· NIF:": ["· Tax ID:", "· N° fiscal :", "· Steuernummer:", "· 税番号："],
    "· Domicilio:": ["· Address:", "· Adresse :", "· Anschrift:", "· 住所："],
    "· Email:": ["· Email:", "· E-mail :", "· E-Mail:", "· メール："],
    "Política de privacidad": ["Privacy policy", "Politique de confidentialité", "Datenschutzerklärung", "プライバシーポリシー"],
    "Responsable, finalidades, base jurídica, conservación, destinatarios (proveedores de alojamiento y correo) y derechos.": [
      "Controller, purposes, legal basis, retention, recipients (hosting and email providers) and rights.",
      "Responsable, finalités, base juridique, conservation, destinataires (hébergement et messagerie) et droits.",
      "Verantwortlicher, Zwecke, Rechtsgrundlage, Speicherdauer, Empfänger (Hosting- und E-Mail-Anbieter) und Rechte.",
      "管理者、利用目的、法的根拠、保存期間、提供先（ホスティング・メール事業者）、および権利。"],
    "Política de cookies": ["Cookie policy", "Politique de cookies", "Cookie-Richtlinie", "Cookieポリシー"],
    "Esta web no instala cookies propias de analítica ni publicidad. Solo guarda en tu navegador tus preferencias de tema (claro u oscuro) e idioma.": [
      "This website sets no analytics or advertising cookies of its own. It only stores your theme (light or dark) and language preferences in your browser.",
      "Ce site n’installe aucun cookie propre d’analyse ou de publicité. Il enregistre seulement dans votre navigateur vos préférences de thème (clair ou sombre) et de langue.",
      "Diese Website setzt keine eigenen Analyse- oder Werbe-Cookies. Sie speichert in Ihrem Browser nur Ihre Einstellungen für Design (hell oder dunkel) und Sprache.",
      "このサイトは独自の解析・広告用Cookieを使用しません。ブラウザにはテーマ（ライト／ダーク）と言語の設定のみを保存します。"],
    "Condiciones de venta de plantillas": ["Template terms of sale", "Conditions de vente des modèles", "Verkaufsbedingungen für Vorlagen", "テンプレート販売条件"],
    "Licencia, entrega, derecho de desistimiento en contenido digital y soporte.": [
      "Licence, delivery, right of withdrawal for digital content and support.",
      "Licence, livraison, droit de rétractation pour les contenus numériques et assistance.",
      "Lizenz, Lieferung, Widerrufsrecht bei digitalen Inhalten und Support.",
      "ライセンス、納品、デジタルコンテンツの撤回権、サポート。"],
    /* Compra y descarga de plantillas */
    "Comprar": ["Buy", "Acheter", "Kaufen", "購入する"],
    "Comprar plantilla": ["Buy template", "Acheter le modèle", "Vorlage kaufen", "テンプレートを購入"],
    "IVA incluido": ["VAT included", "TVA incluse", "inkl. MwSt.", "税込"],
    "Pago seguro con Stripe (tarjeta, Apple Pay, Google Pay).": ["Secure payment with Stripe (card, Apple Pay, Google Pay).", "Paiement sécurisé avec Stripe (carte, Apple Pay, Google Pay).", "Sichere Zahlung mit Stripe (Karte, Apple Pay, Google Pay).", "Stripeによる安全な決済（カード、Apple Pay、Google Pay）。"],
    "Descarga al momento y enlace por email: vale 48 horas y 3 descargas.": ["Instant download plus a link by email: valid for 48 hours and 3 downloads.", "Téléchargement immédiat et lien par e-mail : valable 48 heures et 3 téléchargements.", "Sofortiger Download und Link per E-Mail: 48 Stunden und 3 Downloads gültig.", "すぐにダウンロードでき、メールでもリンクが届きます（48時間・3回まで有効）。"],
    "Quiero recibir la plantilla ahora y sé que, al ser contenido digital, una vez descargada pierdo el derecho de desistimiento. Acepto las": ["I want to receive the template now and understand that, as digital content, I lose my right of withdrawal once it is downloaded. I accept the", "Je souhaite recevoir le modèle maintenant et je comprends qu’en tant que contenu numérique, je perds mon droit de rétractation une fois téléchargé. J’accepte les", "Ich möchte die Vorlage sofort erhalten und weiß, dass ich bei digitalen Inhalten nach dem Download mein Widerrufsrecht verliere. Ich akzeptiere die", "今すぐテンプレートを受け取ることを希望し、デジタルコンテンツのためダウンロード後は撤回権を失うことを理解しています。次に同意します："],
    "condiciones de venta": ["terms of sale", "conditions de vente", "Verkaufsbedingungen", "販売条件"],
    "Cancelar": ["Cancel", "Annuler", "Abbrechen", "キャンセル"],
    "Ir al pago": ["Go to payment", "Passer au paiement", "Zur Zahlung", "お支払いへ進む"],
    "Has cancelado el pago. No se te ha cobrado nada.": ["You cancelled the payment. You have not been charged.", "Vous avez annulé le paiement. Aucun montant n’a été débité.", "Du hast die Zahlung abgebrochen. Es wurde nichts berechnet.", "お支払いをキャンセルしました。料金は発生していません。"],
    "Preparando tu descarga…": ["Preparing your download…", "Préparation de votre téléchargement…", "Dein Download wird vorbereitet…", "ダウンロードを準備しています…"],
    "Un momento, estamos comprobando el pago.": ["One moment, we’re checking your payment.", "Un instant, nous vérifions le paiement.", "Einen Moment, wir prüfen die Zahlung.", "お支払いを確認しています。少々お待ちください。"],
    "Válido hasta:": ["Valid until:", "Valable jusqu’au :", "Gültig bis:", "有効期限："],
    "Descargas que quedan:": ["Downloads left:", "Téléchargements restants :", "Verbleibende Downloads:", "残りダウンロード回数："],
    "Te hemos enviado el mismo enlace a": ["We’ve also sent this link to", "Nous avons aussi envoyé ce lien à", "Wir haben diesen Link auch gesendet an", "同じリンクを次のアドレスに送信しました："],
    "¿Algún problema? Escríbenos a": ["Any problem? Write to us at", "Un problème ? Écrivez-nous à", "Probleme? Schreib uns an", "問題がありますか？こちらまでご連絡ください："],
    "y lo solucionamos.": ["and we’ll sort it out.", "et nous le réglerons.", "und wir lösen es.", "すぐに対応します。"],
    "Falta el enlace de tu compra.": ["Your purchase link is missing.", "Le lien de votre achat est manquant.", "Der Link zu deinem Kauf fehlt.", "購入リンクが見つかりません。"],
    "Abre el enlace del email que te enviamos al comprar.": ["Open the link in the email we sent you after your purchase.", "Ouvrez le lien de l’e-mail que nous vous avons envoyé lors de l’achat.", "Öffne den Link aus der E-Mail, die wir dir nach dem Kauf geschickt haben.", "購入時にお送りしたメールのリンクを開いてください。"],
    "No encontramos esta compra.": ["We couldn’t find this purchase.", "Nous ne trouvons pas cet achat.", "Wir finden diesen Kauf nicht.", "この購入が見つかりません。"],
    "Este enlace no es válido.": ["This link is not valid.", "Ce lien n’est pas valide.", "Dieser Link ist ungültig.", "このリンクは無効です。"],
    "Tu pago se está confirmando.": ["Your payment is being confirmed.", "Votre paiement est en cours de confirmation.", "Deine Zahlung wird bestätigt.", "お支払いを確認中です。"],
    "Algunos métodos de pago tardan un poco. En cuanto se confirme, te llegará el enlace por email.": ["Some payment methods take a little longer. As soon as it’s confirmed, you’ll get the link by email.", "Certains moyens de paiement prennent un peu de temps. Dès la confirmation, vous recevrez le lien par e-mail.", "Manche Zahlungsarten dauern etwas länger. Sobald sie bestätigt ist, bekommst du den Link per E-Mail.", "お支払い方法によっては時間がかかります。確認され次第、メールでリンクをお送りします。"],
    "¡Gracias por tu compra!": ["Thank you for your purchase!", "Merci pour votre achat !", "Danke für deinen Kauf!", "ご購入ありがとうございます！"],
    "Este enlace ha caducado.": ["This link has expired.", "Ce lien a expiré.", "Dieser Link ist abgelaufen.", "このリンクの有効期限が切れました。"],
    "Ya has usado todas las descargas de este enlace.": ["You’ve used all the downloads for this link.", "Vous avez utilisé tous les téléchargements de ce lien.", "Du hast alle Downloads dieses Links verbraucht.", "このリンクのダウンロード回数をすべて使用しました。"],
    "Escríbenos y te lo renovamos.": ["Write to us and we’ll renew it.", "Écrivez-nous et nous le renouvellerons.", "Schreib uns und wir erneuern ihn.", "ご連絡いただければ更新します。"],
    "Tu plantilla está lista:": ["Your template is ready:", "Votre modèle est prêt :", "Deine Vorlage ist bereit:", "テンプレートの準備ができました："],
    "Descargar": ["Download", "Télécharger", "Herunterladen", "ダウンロード"],
    "No se pudo cargar tu descarga.": ["We couldn’t load your download.", "Impossible de charger votre téléchargement.", "Dein Download konnte nicht geladen werden.", "ダウンロードを読み込めませんでした。"],
    "Revisa tu conexión y recarga la página.": ["Check your connection and reload the page.", "Vérifiez votre connexion et rechargez la page.", "Prüfe deine Verbindung und lade die Seite neu.", "接続を確認してページを再読み込みしてください。"]
  };

  /* Catalán: "español": "català" (mismas claves que el diccionario de arriba) */
  const CA = {
    "Saltar al contenido": "Salta al contingut",
    "Aured Studio, inicio": "Aured Studio, inici",
    "Principal": "Principal",
    "Trabajos": "Treballs",
    "Servicios": "Serveis",
    "Plantillas": "Plantilles",
    "Proceso": "Procés",
    "Encargar": "Encarregar",
    "Pide presupuesto": "Demana pressupost",
    "Cambiar tema": "Canvia el tema",
    "Abrir menú": "Obre el menú",
    "Software con criterio. Diseñamos y desarrollamos productos digitales claros, rápidos y fiables.": "Programari amb criteri. Dissenyem i desenvolupem productes digitals clars, ràpids i fiables.",
    "Estudio": "Estudi",
    "Contratar": "Contractar",
    "Web a medida": "Web a mida",
    "Legal": "Legal",
    "Aviso legal": "Avís legal",
    "Privacidad": "Privadesa",
    "Cookies": "Galetes",
    "Hecho a mano en España": "Fet a mà a Espanya",
    "Panel de gestión": "Tauler de gestió",
    "(abre en otra pestaña)": "(s’obre en una pestanya nova)",
    "Ejemplo": "Exemple",
    "+ IVA": "+ IVA",
    "La quiero": "La vull",
    "Ver más": "Veure’n més",
    "Ver plantillas": "Veure plantilles",
    "Pedir presupuesto": "Demanar pressupost",
    "Aured Studio · Webs y software a medida": "Aured Studio · Webs i programari a mida",
    "Diseñamos y desarrollamos webs, apps y software a medida: claros, rápidos y fiables. Encarga tu proyecto o elige una plantilla lista para usar.": "Dissenyem i desenvolupem webs, apps i programari a mida: clars, ràpids i fiables. Encarrega el teu projecte o tria una plantilla a punt per fer servir.",
    "Plantillas web · Aured Studio": "Plantilles web · Aured Studio",
    "Plantillas web profesionales, rápidas y accesibles. Compra y publica en días, o pide que la adaptemos a tu marca.": "Plantilles web professionals, ràpides i accessibles. Compra i publica en dies, o demana que l’adaptem a la teva marca.",
    "Encargar una web · Aured Studio": "Encarregar una web · Aured Studio",
    "Cuéntanos tu proyecto y recibe un presupuesto cerrado para tu web, tienda o app a medida.": "Explica’ns el teu projecte i rep un pressupost tancat per a la teva web, botiga o app a mida.",
    "Solicitud enviada · Aured Studio": "Sol·licitud enviada · Aured Studio",
    "Legal · Aured Studio": "Legal · Aured Studio",
    "Aviso legal, privacidad, cookies y condiciones de Aured Studio.": "Avís legal, privadesa, galetes i condicions d’Aured Studio.",
    "· Estudio de software": "· Estudi de programari",
    "Webs · Tiendas · Apps · Software a medida": "Webs · Botigues · Apps · Programari a mida",
    "Hecho en España": "Fet a Espanya",
    "Software con criterio.": "Programari amb criteri.",
    "Software": "Programari",
    "con": "amb",
    "criterio.": "criteri.",
    "Diseñamos y desarrollamos webs, tiendas y aplicaciones que funcionan. A medida para tu negocio, o con una plantilla lista para salir hoy.": "Dissenyem i desenvolupem webs, botigues i aplicacions que funcionen. A mida per al teu negoci, o amb una plantilla a punt per sortir avui.",
    "Pide tu web a medida": "Demana la teva web a mida",
    "En esta página": "En aquesta pàgina",
    "Dos caminos": "Dos camins",
    "Webs que hemos creado.": "Webs que hem creat.",
    "Proyectos reales, en producción o a punto de salir. Cada uno resuelve un problema concreto de su negocio.": "Projectes reals, en producció o a punt de sortir. Cadascun resol un problema concret del seu negoci.",
    "Filtrar trabajos": "Filtra els treballs",
    "Todos": "Tots",
    "Plataformas": "Plataformes",
    "Tiendas": "Botigues",
    "Apps": "Apps",
    "Corporativas": "Corporatives",
    "Landings": "Landings",
    "Portfolios": "Portfolis",
    "Otros": "Altres",
    "Dos caminos, una misma pieza.": "Dos camins, una mateixa peça.",
    "Elige según tu presupuesto y tus plazos. Las dos opciones se construyen con el mismo cuidado.": "Tria segons el teu pressupost i els teus terminis. Totes dues opcions es construeixen amb la mateixa cura.",
    "Camino A · Recomendado para negocios": "Camí A · Recomanat per a negocis",
    "desde · + IVA · landing a medida": "des de · + IVA · landing a mida",
    "Diseñamos y desarrollamos tu web desde cero, pensada para tu negocio y tus clientes.": "Dissenyem i desenvolupem la teva web des de zero, pensada per al teu negoci i els teus clients.",
    "Diseño exclusivo con tu identidad": "Disseny exclusiu amb la teva identitat",
    "Presupuesto cerrado por fases": "Pressupost tancat per fases",
    "Un único interlocutor de principio a fin": "Un únic interlocutor de principi a fi",
    "Rendimiento, accesibilidad y SEO técnico de serie": "Rendiment, accessibilitat i SEO tècnic de sèrie",
    "o": "o",
    "mismo cuidado": "mateixa cura",
    "Camino B · Rápido y económico": "Camí B · Ràpid i econòmic",
    "Plantilla web": "Plantilla web",
    "desde · + IVA · instalación desde 250 €": "des de · + IVA · instal·lació des de 250 €",
    "Elige un diseño probado, cambia textos e imágenes y publica en días, no en semanas.": "Tria un disseny provat, canvia textos i imatges i publica en dies, no en setmanes.",
    "Precio cerrado desde el primer día": "Preu tancat des del primer dia",
    "Modo claro y oscuro, adaptada a móvil": "Mode clar i fosc, adaptada al mòbil",
    "Instalación y personalización opcionales": "Instal·lació i personalització opcionals",
    "Código limpio que te pertenece": "Codi net que et pertany",
    "Lo esencial, bien hecho.": "L’essencial, ben fet.",
    "Un solo equipo para el diseño, el desarrollo y el mantenimiento. Sin intermediarios.": "Un sol equip per al disseny, el desenvolupament i el manteniment. Sense intermediaris.",
    "Webs corporativas": "Webs corporatives",
    "Webs que explican lo que haces y convierten visitas en clientes.": "Webs que expliquen el que fas i converteixen visites en clients.",
    "Tiendas online": "Botigues en línia",
    "Tiendas rápidas, fáciles de gestionar y preparadas para vender.": "Botigues ràpides, fàcils de gestionar i preparades per vendre.",
    "Landing pages": "Landing pages",
    "Una página, un objetivo, resultados medibles.": "Una pàgina, un objectiu, resultats mesurables.",
    "Apps móviles": "Apps mòbils",
    "Aplicaciones nativas y multiplataforma con experiencia de primer nivel.": "Aplicacions natives i multiplataforma amb una experiència de primer nivell.",
    "Software a medida": "Programari a mida",
    "Software que se adapta a tu proceso, no al revés.": "Programari que s’adapta al teu procés, i no a l’inrevés.",
    "Automatizaciones e integraciones": "Automatitzacions i integracions",
    "Tus herramientas, conectadas. Menos tareas repetitivas, menos errores.": "Les teves eines, connectades. Menys tasques repetitives, menys errors.",
    "Plantillas listas para publicar.": "Plantilles a punt per publicar.",
    "Diseños probados para los casos más comunes. Tú pones el contenido; si quieres, nosotros la instalamos.": "Dissenys provats per als casos més habituals. Tu hi poses el contingut; si vols, nosaltres la instal·lem.",
    "Ver todas las plantillas": "Veure totes les plantilles",
    "Plantillas anteriores": "Plantilles anteriors",
    "Más plantillas": "Més plantilles",
    "Sin improvisación. Pieza a pieza.": "Sense improvisació. Peça a peça.",
    "Fases claras y entregables claros. Cada paso encaja con el anterior, como las teselas de nuestro logo.": "Fases clares i lliurables clars. Cada pas encaixa amb l’anterior, com les tessel·les del nostre logo.",
    "Fase 01": "Fase 01",
    "Fase 02": "Fase 02",
    "Fase 03": "Fase 03",
    "Fase 04": "Fase 04",
    "Descubrimiento": "Descobriment",
    "Entendemos tu negocio, tus clientes y el objetivo de la web. Recibes un presupuesto cerrado.": "Entenem el teu negoci, els teus clients i l’objectiu de la web. Reps un pressupost tancat.",
    "Diseño": "Disseny",
    "Diseñamos las pantallas clave y las revisamos contigo antes de escribir código.": "Dissenyem les pantalles clau i les revisem amb tu abans d’escriure codi.",
    "Desarrollo": "Desenvolupament",
    "Construimos la web con tecnología actual. Puedes seguir el avance en todo momento.": "Construïm la web amb tecnologia actual. Pots seguir l’avenç en tot moment.",
    "Lanzamiento": "Llançament",
    "Publicamos, medimos rendimiento y te enseñamos a gestionarla. Seguimos a tu lado.": "Publiquem, mesurem el rendiment i t’ensenyem a gestionar-la. Continuem al teu costat.",
    "Producto propio": "Producte propi",
    "Creamos productos propios. Por eso entendemos los tuyos.": "Creem productes propis. Per això entenem els teus.",
    "FinaPocket es nuestra app de finanzas personales y familiares. Lanzar y mantener nuestro propio software nos enseña lo que de verdad importa en el tuyo.": "FinaPocket és la nostra app de finances personals i familiars. Llançar i mantenir el nostre propi programari ens ensenya el que de debò importa en el teu.",
    "En desarrollo": "En desenvolupament",
    "Este mes": "Aquest mes",
    "8 % menos en ocio": "8 % menys en oci",
    "Hogar": "Llar",
    "Comida": "Menjar",
    "Ocio": "Oci",
    "Ahorro": "Estalvi",
    "Antes de empezar.": "Abans de començar.",
    "Lo que más nos preguntan. ¿Te queda alguna duda?": "El que més ens pregunten. Tens algun dubte?",
    "Escríbenos": "Escriu-nos",
    "¿Cuánto cuesta una web a medida?": "Quant costa una web a mida?",
    "Depende del número de páginas y funciones. Tras una primera conversación recibes un presupuesto cerrado por fases, sin sorpresas.": "Depèn del nombre de pàgines i funcions. Després d’una primera conversa reps un pressupost tancat per fases, sense sorpreses.",
    "¿Cuánto se tarda?": "Quant es triga?",
    "Una plantilla puede estar publicada en pocos días. Una web a medida suele llevar varias semanas; te damos un calendario realista desde el principio.": "Una plantilla pot estar publicada en pocs dies. Una web a mida sol trigar diverses setmanes; et donem un calendari realista des del principi.",
    "¿De quién es el código y el diseño?": "De qui és el codi i el disseny?",
    "Tuyo. Lo entregado te pertenece según las condiciones del contrato.": "Teu. El que s’entrega et pertany segons les condicions del contracte.",
    "¿Puedo editar la web yo mismo?": "Puc editar la web jo mateix?",
    "Sí, puedes cambiar textos e imágenes cuando quieras. Y si prefieres no preocuparte, con el mantenimiento nos encargamos nosotros.": "Sí, pots canviar textos i imatges quan vulguis. I si prefereixes no preocupar-te’n, amb el manteniment ens n’encarreguem nosaltres.",
    "¿Ofrecéis mantenimiento?": "Oferiu manteniment?",
    "Sí. Podemos encargarnos de actualizaciones, copias de seguridad y mejoras continuas.": "Sí. Ens podem encarregar d’actualitzacions, còpies de seguretat i millores contínues.",
    "Hablemos": "Parlem",
    "¿Encajamos": "Encaixem",
    "Cuéntanos tu proyecto. Te respondemos con una propuesta clara y un presupuesto cerrado.": "Explica’ns el teu projecte. Et responem amb una proposta clara i un pressupost tancat.",
    "corporativa": "corporativa",
    "portfolio": "portfoli",
    "landing": "landing",
    "negocio": "negoci",
    "tienda": "botiga",
    "Web corporativa de 5 páginas para pymes y autónomos.": "Web corporativa de 5 pàgines per a pimes i autònoms.",
    "5 páginas editables": "5 pàgines editables",
    "Modo claro y oscuro": "Mode clar i fosc",
    "Formulario de contacto": "Formulari de contacte",
    "SEO técnico base": "SEO tècnic base",
    "Portfolio para creativos, fotógrafos y estudios.": "Portfoli per a creatius, fotògrafs i estudis.",
    "Galería filtrable": "Galeria filtrable",
    "Fichas de proyecto": "Fitxes de projecte",
    "Página «Sobre mí»": "Pàgina «Sobre mi»",
    "Carga optimizada de imágenes": "Càrrega optimitzada d’imatges",
    "Landing page de un objetivo para productos y servicios.": "Landing page d’un objectiu per a productes i serveis.",
    "1 página por secciones": "1 pàgina per seccions",
    "Lista de espera": "Llista d’espera",
    "Preguntas frecuentes": "Preguntes freqüents",
    "Analítica sin cookies": "Analítica sense galetes",
    "Web para restaurantes y cafeterías con carta y reservas.": "Web per a restaurants i cafeteries amb carta i reserves.",
    "Carta editable": "Carta editable",
    "Horarios y mapa": "Horaris i mapa",
    "Enlace a reservas": "Enllaç a reserves",
    "Optimizada para móvil": "Optimitzada per a mòbil",
    "Web para profesionales de salud, bienestar y asesorías.": "Web per a professionals de salut, benestar i assessories.",
    "Servicios y tarifas": "Serveis i tarifes",
    "Equipo": "Equip",
    "Solicitud de cita": "Sol·licitud de cita",
    "Textos legales base": "Textos legals base",
    "Tienda online pequeña, lista para conectar pagos.": "Botiga en línia petita, a punt per connectar pagaments.",
    "Catálogo y ficha de producto": "Catàleg i fitxa de producte",
    "Carrito": "Cistella",
    "Pagos con Stripe": "Pagaments amb Stripe",
    "Gestión sencilla": "Gestió senzilla",
    "Plantillas web listas para publicar.": "Plantilles web a punt per publicar.",
    "Diseños probados, rápidos y accesibles. Compra la plantilla, o pídenos que la instalemos y la adaptemos a tu marca.": "Dissenys provats, ràpids i accessibles. Compra la plantilla, o demana’ns que la instal·lem i l’adaptem a la teva marca.",
    "Filtrar plantillas": "Filtra les plantilles",
    "Todas": "Totes",
    "Portfolio": "Portfoli",
    "Landing": "Landing",
    "Negocio local": "Negoci local",
    "Tienda": "Botiga",
    "Rápidas de serie": "Ràpides de sèrie",
    "Sin dependencias innecesarias. Pensadas para cargar en menos de 2 segundos.": "Sense dependències innecessàries. Pensades per carregar en menys de 2 segons.",
    "Fáciles de adaptar": "Fàcils d’adaptar",
    "Colores, tipografías y textos centralizados para cambiarlos en minutos.": "Colors, tipografies i textos centralitzats per canviar-los en minuts.",
    "Instalación opcional": "Instal·lació opcional",
    "Si lo prefieres, la publicamos y la adaptamos a tu marca por un precio cerrado: desde 250 € + IVA.": "Si ho prefereixes, la publiquem i l’adaptem a la teva marca per un preu tancat: des de 250 € + IVA.",
    "Cuéntanos tu proyecto.": "Explica’ns el teu projecte.",
    "Tres pasos, unos 2 minutos. Te respondemos con una propuesta clara y un presupuesto cerrado.": "Tres passos, uns 2 minuts. Et responem amb una proposta clara i un pressupost tancat.",
    "No rellenar:": "No ho omplis:",
    "¿Qué necesitas?": "Què necessites?",
    "Tipo de proyecto": "Tipus de projecte",
    "Web corporativa": "Web corporativa",
    "Presentar tu negocio": "Presentar el teu negoci",
    "Tienda online": "Botiga en línia",
    "Vender por internet": "Vendre per internet",
    "Landing page": "Landing page",
    "Una página, un objetivo": "Una pàgina, un objectiu",
    "Plantilla": "Plantilla",
    "Instalada y adaptada": "Instal·lada i adaptada",
    "App móvil": "App mòbil",
    "Android / iOS": "Android / iOS",
    "Procesos internos": "Processos interns",
    "Elige una opción para continuar.": "Tria una opció per continuar.",
    "Plantilla elegida": "Plantilla triada",
    "Aún no lo sé": "Encara no ho sé",
    "Detalles del proyecto": "Detalls del projecte",
    "Cuéntanos tu idea": "Explica’ns la teva idea",
    "A qué se dedica tu negocio, qué quieres conseguir con la web y si tienes alguna referencia.": "A què es dedica el teu negoci, què vols aconseguir amb la web i si tens alguna referència.",
    "Con 3 o 4 frases es suficiente.": "Amb 3 o 4 frases n’hi ha prou.",
    "Cuéntanos al menos un poco sobre el proyecto.": "Explica’ns almenys una mica el projecte.",
    "Funciones que necesitas": "Funcions que necessites",
    "Blog": "Blog",
    "Reservas / citas": "Reserves / cites",
    "Pagos online": "Pagaments en línia",
    "Varios idiomas": "Diversos idiomes",
    "Área de clientes": "Àrea de clients",
    "Integraciones": "Integracions",
    "Presupuesto aproximado": "Pressupost aproximat",
    "Prefiero no decirlo": "Prefereixo no dir-ho",
    "Menos de 1.000 €": "Menys de 1.000 €",
    "1.000 € – 3.000 €": "1.000 € – 3.000 €",
    "3.000 € – 8.000 €": "3.000 € – 8.000 €",
    "Más de 8.000 €": "Més de 8.000 €",
    "¿Para cuándo?": "Per a quan?",
    "Sin fecha fija": "Sense data fixa",
    "Lo antes posible": "Com més aviat millor",
    "En 1 – 2 meses": "D’aquí a 1 – 2 mesos",
    "En 3 meses o más": "D’aquí a 3 mesos o més",
    "Tus datos": "Les teves dades",
    "Nombre": "Nom",
    "Escribe tu nombre.": "Escriu el teu nom.",
    "Email": "Correu electrònic",
    "Revisa el email: parece incompleto.": "Revisa el correu: sembla incomplet.",
    "Empresa o proyecto": "Empresa o projecte",
    "Teléfono": "Telèfon",
    "He leído y acepto la": "He llegit i accepto la",
    "política de privacidad": "política de privadesa",
    ". Usaremos tus datos solo para responder a tu solicitud.": ". Farem servir les teves dades només per respondre la teva sol·licitud.",
    "Necesitamos tu consentimiento para responderte.": "Necessitem el teu consentiment per respondre’t.",
    "Atrás": "Enrere",
    "Continuar": "Continua",
    "Enviar solicitud": "Envia la sol·licitud",
    "Qué pasa después": "Què passa després",
    "Leemos tu caso y te escribimos en 1 o 2 días laborables.": "Llegim el teu cas i t’escrivim en 1 o 2 dies laborables.",
    "Hacemos una llamada corta para resolver dudas.": "Fem una trucada curta per resoldre dubtes.",
    "Recibes un presupuesto cerrado por fases.": "Reps un pressupost tancat per fases.",
    "¿Prefieres escribirnos?": "Prefereixes escriure’ns?",
    "Solicitud enviada.": "Sol·licitud enviada.",
    "Gracias. Leemos tu caso y te escribimos en 1 o 2 días laborables.": "Gràcies. Llegim el teu cas i t’escrivim en 1 o 2 dies laborables.",
    "Volver al inicio": "Torna a l’inici",
    "Información legal": "Informació legal",
    "Textos pendientes. Deben redactarse con los datos reales del titular (nombre, NIF, domicilio) antes de publicar la web.": "Textos pendents. S’han de redactar amb les dades reals del titular (nom, NIF, domicili) abans de publicar la web.",
    "Titular:": "Titular:",
    "· NIF:": "· NIF:",
    "· Domicilio:": "· Domicili:",
    "· Email:": "· Correu:",
    "Política de privacidad": "Política de privadesa",
    "Responsable, finalidades, base jurídica, conservación, destinatarios (proveedores de alojamiento y correo) y derechos.": "Responsable, finalitats, base jurídica, conservació, destinataris (proveïdors d’allotjament i correu) i drets.",
    "Política de cookies": "Política de galetes",
    "Esta web no instala cookies propias de analítica ni publicidad. Solo guarda en tu navegador tus preferencias de tema (claro u oscuro) e idioma.": "Aquesta web no instal·la galetes pròpies d’analítica ni de publicitat. Només desa al teu navegador les teves preferències de tema (clar o fosc) i d’idioma.",
    "Condiciones de venta de plantillas": "Condicions de venda de plantilles",
    "Licencia, entrega, derecho de desistimiento en contenido digital y soporte.": "Llicència, lliurament, dret de desistiment en contingut digital i suport.",
    /* Compra y descarga de plantillas */
    "Comprar": "Comprar",
    "Comprar plantilla": "Comprar plantilla",
    "IVA incluido": "IVA inclòs",
    "Pago seguro con Stripe (tarjeta, Apple Pay, Google Pay).": "Pagament segur amb Stripe (targeta, Apple Pay, Google Pay).",
    "Descarga al momento y enlace por email: vale 48 horas y 3 descargas.": "Descàrrega immediata i enllaç per correu: val 48 hores i 3 descàrregues.",
    "Quiero recibir la plantilla ahora y sé que, al ser contenido digital, una vez descargada pierdo el derecho de desistimiento. Acepto las": "Vull rebre la plantilla ara i sé que, en ser contingut digital, un cop descarregada perdo el dret de desistiment. Accepto les",
    "condiciones de venta": "condicions de venda",
    "Cancelar": "Cancel·la",
    "Ir al pago": "Ves al pagament",
    "Has cancelado el pago. No se te ha cobrado nada.": "Has cancel·lat el pagament. No se t’ha cobrat res.",
    "Preparando tu descarga…": "Preparant la teva descàrrega…",
    "Un momento, estamos comprobando el pago.": "Un moment, estem comprovant el pagament.",
    "Válido hasta:": "Vàlid fins a:",
    "Descargas que quedan:": "Descàrregues que queden:",
    "Te hemos enviado el mismo enlace a": "T’hem enviat el mateix enllaç a",
    "¿Algún problema? Escríbenos a": "Algun problema? Escriu-nos a",
    "y lo solucionamos.": "i ho solucionem.",
    "Falta el enlace de tu compra.": "Falta l’enllaç de la teva compra.",
    "Abre el enlace del email que te enviamos al comprar.": "Obre l’enllaç del correu que et vam enviar en comprar.",
    "No encontramos esta compra.": "No trobem aquesta compra.",
    "Este enlace no es válido.": "Aquest enllaç no és vàlid.",
    "Tu pago se está confirmando.": "El teu pagament s’està confirmant.",
    "Algunos métodos de pago tardan un poco. En cuanto se confirme, te llegará el enlace por email.": "Alguns mètodes de pagament triguen una mica. Quan es confirmi, et arribarà l’enllaç per correu.",
    "¡Gracias por tu compra!": "Gràcies per la teva compra!",
    "Este enlace ha caducado.": "Aquest enllaç ha caducat.",
    "Ya has usado todas las descargas de este enlace.": "Ja has fet servir totes les descàrregues d’aquest enllaç.",
    "Escríbenos y te lo renovamos.": "Escriu-nos i te’l renovem.",
    "Tu plantilla está lista:": "La teva plantilla està llesta:",
    "Descargar": "Descarrega",
    "No se pudo cargar tu descarga.": "No s’ha pogut carregar la teva descàrrega.",
    "Revisa tu conexión y recarga la página.": "Revisa la connexió i torna a carregar la pàgina."
  };
  for (const k in CA) (T[k] ||= [])[IDX.ca] = CA[k];

  /* Textos con partes variables */
  const P = [
    [/^Paso (\d+) de (\d+)$/, ["Step $1 of $2", "Étape $1 sur $2", "Schritt $1 von $2", "ステップ $1 / $2", "Pas $1 de $2"]],
    [/^(\d+) proyectos?$/, ["$1 projects", "$1 projets", "$1 Projekte", "$1 件のプロジェクト", "$1 projectes"]],
    [/^Visitar (.+)$/, ["Visit $1", "Visiter $1", "$1 besuchen", "$1 を見る", "Visita $1"]],
    [/^Visitar la web$/, ["Visit the website", "Voir le site", "Website besuchen", "サイトを見る", "Visita la web"]]
  ];

  /* Etiquetas del selector, en cada idioma */
  const UI = { es: "Idioma", en: "Language", fr: "Langue", de: "Sprache", ja: "言語", ca: "Idioma" };

  /* ---------- Motor ---------- */
  const norm = s => s.replace(/\s+/g, " ").trim();
  const tr = (es, lang) => {
    if (lang === "es") return es;
    const k = norm(es); if (!k) return null;
    const e = T[k]; if (e && e[IDX[lang]] != null) return e[IDX[lang]];
    for (const [re, out] of P) if (re.test(k)) return k.replace(re, out[IDX[lang]]);
    return null;
  };

  const SKIP = "script,style,svg,textarea,[translate=no],.brand__name";
  const ATTRS = ["aria-label", "placeholder", "title", "alt"];
  const origText = new WeakMap(), origAttr = new WeakMap();
  let lang = "es";

  const doText = n => {
    const p = n.parentElement; if (!p || p.closest(SKIP) || p.closest(".split")) return;
    if (lang === "es") { if (origText.has(n) && n.data !== origText.get(n)) n.data = origText.get(n); return; }
    const src = origText.has(n) ? origText.get(n) : n.data;
    const t = tr(src, lang);
    if (t == null) { if (origText.has(n) && n.data !== src) n.data = src; return; }
    origText.set(n, src);
    const lead = src.match(/^\s*/)[0], trail = src.match(/\s*$/)[0];
    const out = lead + t + trail;
    if (n.data !== out) n.data = out;
  };
  const doAttrs = el => {
    if (el.closest("script,style,svg,[translate=no]")) return;
    let o = origAttr.get(el);
    for (const a of ATTRS) {
      if (!el.hasAttribute(a)) continue;
      if (!o) origAttr.set(el, o = {});
      if (!(a in o)) o[a] = el.getAttribute(a);
      const t = tr(o[a], lang);
      el.setAttribute(a, t == null ? o[a] : t);
    }
    // Las opciones sin «value» se envían en español aunque se vean traducidas
    if (el.tagName === "OPTION" && !el.hasAttribute("value")) el.setAttribute("value", el.text);
  };
  const apply = node => {
    if (node.nodeType === 3) return doText(node);
    if (node.nodeType !== 1) return;
    doAttrs(node);
    node.querySelectorAll("*").forEach(doAttrs);
    const w = d.createTreeWalker(node, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) doText(n);
  };

  /* Titulares que motion.js parte en palabras */
  const heads = [...d.querySelectorAll(".page-head .display")];
  heads.forEach(h => { h.dataset.i18nSrc = norm(h.textContent); });
  const rebuildHeads = () => heads.forEach(h => {
    if (!h.classList.contains("split")) return;
    const txt = tr(h.dataset.i18nSrc, lang) ?? h.dataset.i18nSrc;
    const esc = s => s.replace(/[&<>]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[m]));
    h.innerHTML = txt.split(/\s+/).map((w, i) => `<span class="w"><span style="--i:${i}">${esc(w)}</span></span>`).join(" ");
  });

  const meta = d.querySelector('meta[name="description"]');
  const src = { title: d.title, desc: meta?.content };

  /* Fuente japonesa solo si hace falta */
  const jaFont = () => {
    if (d.getElementById("font-ja")) return;
    const l = d.createElement("link"); l.id = "font-ja"; l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&display=swap";
    d.head.append(l);
  };

  let obs;
  const setLang = (code, save) => {
    if (!LANGS.some(l => l.code === code)) code = "es";
    lang = code;
    root.lang = code;
    if (code === "ja") jaFont();
    obs?.disconnect();
    apply(d.body);
    rebuildHeads();
    d.title = tr(src.title, code) ?? src.title;
    if (meta && src.desc) meta.content = tr(src.desc, code) ?? src.desc;
    d.querySelectorAll('input[name="idioma"]').forEach(i => { i.value = LANGS.find(l => l.code === code).name; });
    updateUI();
    obs?.observe(d.body, { childList: true, subtree: true });
    if (save) try { localStorage.setItem("lang", code); } catch (e) {}
  };

  /* ---------- Selector en la esquina del header ---------- */
  const globe = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20"/></svg>';
  const box = d.createElement("div");
  box.className = "lang"; box.setAttribute("translate", "no");
  box.innerHTML = `
    <button class="btn btn--ghost btn--sm lang__btn" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="lang-menu">${globe}<span class="lang__code">ES</span></button>
    <ul class="lang__menu" id="lang-menu" hidden>
      ${LANGS.map(l => `<li><button type="button" lang="${l.code}" data-lang="${l.code}" aria-pressed="false"><span>${l.name}</span><span class="lang__k">${l.code.toUpperCase()}</span></button></li>`).join("")}
    </ul>`;
  const actions = d.querySelector(".header__actions");
  if (actions) actions.insertBefore(box, actions.querySelector(".menu-btn"));
  const btn = box.querySelector(".lang__btn"), menu = box.querySelector(".lang__menu");
  const items = [...menu.querySelectorAll("button")];
  function updateUI() {
    box.querySelector(".lang__code").textContent = lang.toUpperCase();
    btn.setAttribute("aria-label", `${UI[lang]}: ${LANGS.find(l => l.code === lang).name}`);
    btn.title = UI[lang];
    items.forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  }
  const open = on => {
    menu.hidden = !on; btn.setAttribute("aria-expanded", on);
    if (on) (items.find(b => b.dataset.lang === lang) || items[0]).focus();
  };
  btn.addEventListener("click", () => open(menu.hidden));
  menu.addEventListener("click", e => {
    const b = e.target.closest("[data-lang]"); if (!b) return;
    setLang(b.dataset.lang, true); open(false); btn.focus();
  });
  box.addEventListener("keydown", e => {
    if (e.key === "Escape" && !menu.hidden) { open(false); btn.focus(); return; }
    if (menu.hidden || !["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    const i = items.indexOf(d.activeElement), n = items.length;
    const j = e.key === "Home" ? 0 : e.key === "End" ? n - 1 : (i + (e.key === "ArrowDown" ? 1 : -1) + n) % n;
    items[j].focus();
  });
  d.addEventListener("click", e => { if (!menu.hidden && !box.contains(e.target)) open(false); });

  /* Contenido que llega después (trabajos, pasos del formulario...) */
  obs = new MutationObserver(ms => {
    if (lang === "es") return;
    obs.disconnect();
    ms.forEach(m => m.addedNodes.forEach(apply));
    obs.observe(d.body, { childList: true, subtree: true });
  });

  /* API para otras partes de la web y el panel */
  window.auredI18n = {
    get lang() { return lang; },
    t: s => tr(s, lang) ?? s,
    set: c => setLang(c, true),
    // Añade traducciones al vuelo: add("texto", { en, fr, de, ja })
    add: (es, tx) => {
      const k = norm(String(es || "")); if (!k || !tx) return;
      const e = T[k] ? [...T[k]] : [];
      for (const c in IDX) if (tx[c] && String(tx[c]).trim()) e[IDX[c]] = String(tx[c]).trim();
      if (e.length) T[k] = e;
    }
  };

  /* Idioma inicial: ?lang=xx, preferencia guardada o idioma del navegador */
  const pick = () => {
    const q = new URLSearchParams(location.search).get("lang");
    if (q && LANGS.some(l => l.code === q)) { try { localStorage.setItem("lang", q); } catch (e) {} return q; }
    try { const s = localStorage.getItem("lang"); if (s) return s; } catch (e) {}
    for (const l of navigator.languages || [navigator.language || "es"]) {
      const b = String(l).toLowerCase().slice(0, 2);
      if (["es", "gl", "eu"].includes(b)) return "es";
      if (b in IDX) return b;
    }
    return "en";
  };
  setLang(pick(), false);
})();
