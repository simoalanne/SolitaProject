export const translations = {
  en: {
    // General translations
    home: "Home",
    settings: "Settings",
    about: "About",
    settings_description: "Manage your application settings here.",
    dark_mode: "Dark mode",
    language: "Language",
    finnish: "Finnish",
    english: "English",
    menu: "Menu",
    input_title: "Funding Assessment Tool",
    processing_input: "Processing your input...",
    project_description_placeholder: "Project Description (min {min} characters)",
    business_id_or_company_name: "Business ID or Company Name",
    is_startup_or_rd_driven: "Is the company a startup or R&D driven?",
    paste_financial_data: "Paste financial data from Kauppalehti taloustiedot table.",
    open_kauppalehti: "Open company details in Kauppalehti",
    financial_data_synced: "Financial data added successfully.",
    revenues: "Revenues",
    profits: "Profits",
    clear_financial_data: "Clear Financial Data",
    save_financial_data: "Save Financial Data",
    submit: "Submit",
    parsing_failed_financial_data:
      "Parsing of financial data failed. Please check the pasted data format.",
    add_data_manually: "Add Financial Data Manually",
    paste_from_kauppalehti: "Paste from Kauppalehti",
    project_budget_placeholder: "Project Budget (min {min} €)",
    requested_funding_placeholder: "Requested Funding (min {min} €)",
    description_placeholder: "Description (min {min} characters)",
    project_assessment_results: "Project Assessment Results",
    innovation: "Innovation",
    strategic_fit: "Strategic fit",
    overall_assessment: "Overall assessment",
    clarity: "Clarity",
    relevancy: "Relevancy",
    company_evaluations: "Company Evaluations",
    llm_feedback: "LLM Project Idea Feedback",
    llm_role_feedback: "LLM Company Role Feedback",
    no_feedback_available:
      "Something went wrong while generating the feedback, so no feedback is available.",
    loading: "Loading...",

    // About page translations
    about_title: "Funding Assessment Tool",
    about_overview_title: "Overview",
    about_overview: "This tool has been developed in collaboration with Solita and TAMK.",
    about_overview2:
      "The goal is to demonstrate how funding organizations evaluate R&D and/or innovation projects by highlighting the strengths, risks, and suitability of the project for funding.",
    about_overview3: "All results are indicative and do not guarantee or preclude funding.",
    about_criteria_title: "What the tool evaluates",
    about_criteria:
      "The evaluation considers multiple aspects of the project and participating companies:",
    about_criterialist_profit:
      "What is the current financial status of the company? How has it performed historically?",
    about_criterialist_capital: "Has the company received too much funding already?",
    about_criterialist_strategic:
      "How innovative the project is? How well it fits with typical strategic goals of public funding?",
    about_criterialist_skills: "Is the role of each company clear and relevant?",
    about_submitting2:
      "You will see scores and insights for each company and the overall project, along with textual feedback for the project description and company roles.",
    about_usage_title: "How to Use the Tool",
    about_usagelist_projectdesc: "Enter a project description explaining your goals.",
    about_usagelist_businessID: "Fill in the business ID or name of the company.",
    about_usagelist_budget: "Specify the budget and requested funding of the company.",
    about_usagelist_companydesc:
      "Provide a short description on the role of the company in the project.",
    about_usagelist_kauppalehti:
      "If you would like the company's financial risk to be assessed, you can enter the financial data manually or copy it from Kauppalehti.fi.",
    about_usagelist_startup_or_rd:
      "You can mark the company as a startup or R&D driven as desired. If done, financial risk will not be assessed and different thresholds are used in funding history assessment.",
    about_usagelist_adding_new_companies:
      "You can add new companies to the project by clicking the + button.",
    about_disclaimer: "Disclaimer",
    about_no_affiliation:
      "This tool is independent and not affiliated with Kauppalehti or any funding organization.",
    about_open_source: "This web application is an open source project: ",
    about_open_source_link: "View the code on GitHub.",
    about_other_info: "Other useful information",

    // Error messages
    error_INVALID_BUSINESS_ID_FORMAT: "The business ID format is invalid.",
    error_INVALID_BUSINESS_ID_CHECK_DIGIT: "The business ID check digit is incorrect.",
    error_BUSINESS_IDS_NOT_UNIQUE: "Each business ID must be unique within the consortium.",
    error_REQUESTED_FUNDING_EXCEEDS_BUDGET: "Requested funding cannot exceed the project budget.",
    error_REQUESTED_FUNDING_TOO_HIGH_RELATIVE_TO_BUDGET:
      "Requested funding can be at most {percent}% of the budget.",
    error_TOO_SMALL: "The entered value is too small.",
    error_TOO_BIG: "The entered value is too large.",
    error_TOO_SHORT: "The entered text is too short.",
    error_TOO_LONG: "The entered text is too long.",
    error_INVALID_REVENUE_ENTRIES_COUNT: "Please provide the correct number of revenue entries.",
    error_INVALID_PROFIT_ENTRIES_COUNT: "Please provide the correct number of profit entries.",
    error_REQUIRED_FIELD_MISSING: "This field is required.",
    error_UNKNOWN_ERROR: "An unknown error occurred. Please check your input.",

    // Form configuration
    show_advanced_configuration: "Show advanced options",
    reset_to_defaults: "Reset values to defaults",
    financial_risk_analysis:
      "Financial risk analysis (Not applied for startup or R&D driven companies)",
    funding_history_analysis: "Funding history analysis",
    weights_configuration: "Configure weighting of different analysis areas",
    company_related_weights: "Company analysis related weights",
    project_related_weights: "Project analysis related weights",
    weight: "Rule weight",
    in_use_question: "In use?",

    // Dynamic config keys (rule names and params)
    financialRisk: "Financial risk",
    "financialRisk.consecutiveLosses": "Consecutive losses",
    "financialRisk.consecutiveLosses.maxAllowedLossYears": "Max allowed (years)",
    "financialRisk.consecutiveLosses.startingIndex": "Starting index",
    "financialRisk.consecutiveLosses.startingIndex.tooltip":
      "The year index from where to start counting consecutive loss years (0 = start from the beginning).",
    "financialRisk.lowProfitMargin": "Low profit margin",
    "financialRisk.lowProfitMargin.minMarginPercent": "Margin threshold (%)",
    "financialRisk.highRevenueVolatility": "High revenue volatility",
    "financialRisk.highRevenueVolatility.maxVolatilityPercent": "Volatility threshold (%)",
    "financialRisk.revenueNotGrowing": "Revenue not growing",
    "financialRisk.revenueNotGrowing.consecutiveYearsWithoutGrowth":
      "Consecutive years without growth",
    "financialRisk.revenueNotGrowing.growthRateThreshold": "Growth rate threshold (%)",
    "financialRisk.revenueNotGrowing.growthRateThreshold.tooltip":
      "Minimum growth rate (%) to previous year to be considered as growth.",
    "financialRisk.unrealisticBudget": "Unrealistic budget",
    "financialRisk.unrealisticBudget.budgetToRevenueRatio": "Max budget-to-revenue ratio (%)",
    "financialRisk.unrealisticBudget.budgetToRevenueRatio.tooltip":
      "Maximum allowed ratio between project budget and latest annual revenue",

    fundingHistory: "Funding history",
    "fundingHistory.tooRecentFunding": "Funding that's too recent?",
    "fundingHistory.tooRecentFunding.minTimeAgo": "Too recent threshold (years)",
    "fundingHistory.tooRecentFunding.startupMinTimeAgo":
      "Too recent threshold for startups (years)",
    "fundingHistory.tooRecentFunding.startupMinTimeAgo.tooltip":
      "Used when the company is marked as a startup or R&D driven.",
    "fundingHistory.tooManyInstances": "Funding received too many times?",
    "fundingHistory.tooManyInstances.maxAllowed": "Maximum allowed",
    "fundingHistory.tooManyInstances.maxAllowedForStartups": "Maximum allowed for startups",
    "fundingHistory.tooManyInstances.maxAllowedForStartups.tooltip":
      "Used when the company is marked as a startup or R&D driven.",

    // Financial risk and funding history results
    "n/a": "Not assessed",
    none: "None",
    low: "Low",
    medium: "Medium",
    high: "High",

    // Weight labels
    "weights.company.financialRisk": "Financial risk",
    "weights.company.fundingHistory": "Funding history",
    "weights.company.descriptionClarity": "Description clarity",
    "weights.company.descriptionRelevancy": "Description relevancy",
    "weights.project.allCompanyEvaluations": "All company evaluations",
    "weights.project.strategicFit": "Strategic fit",
    "weights.project.innovation": "Innovation",

    // financial risk explanations
    "fre.consecutiveLosses.favorable":
      "{lossYears} consecutive loss years is below maximum of {maxAllowedLossYears} years",
    "fre.consecutiveLosses.unfavorable":
      "{lossYears} consecutive loss years exceeds maximum of {maxAllowedLossYears} years",
    "fre.lowProfitMargin.favorable":
      "Average profit margin of {averageMarginPercent} is above required {minMarginPercent}",
    "fre.lowProfitMargin.unfavorable":
      "Average profit margin of {averageMarginPercent} is below required {minMarginPercent}",
    "fre.highRevenueVolatility.favorable":
      "Revenue volatility of {volatilityPercent} is below maximum of {maxVolatilityPercent}",
    "fre.highRevenueVolatility.unfavorable":
      "Revenue volatility of {volatilityPercent} exceeds maximum of {maxVolatilityPercent}",
    "fre.revenueNotGrowing.favorable":
      "Revenue has not grown in {foundYears} years, below maximum of {consecutiveYearsWithoutGrowth}",
    "fre.revenueNotGrowing.unfavorable":
      "Revenue has not grown in {foundYears} years, exceeds maximum of {consecutiveYearsWithoutGrowth}",
    "fre.unrealisticBudget.unfavorable":
      "Budget-to-revenue ratio of {ratio} exceeds maximum of {budgetToRevenueRatio}",
    "fre.noFinancialData.n/a": "No financial data available. Financial risk not assessed.",
    "fre.noValidRevenueData.unfavorable":
      "The financial data has no revenue, which makes the financial risk high.",
    "fre.startupOrRDDriven.n/a":
      "Company is marked as a startup or R&D driven. Financial risk not assessed.",
    "fre.noRulesToPerform.n/a": "All rules have been disabled, Financial risk not assessed.",

    // funding history explanations
    "fhe.tooRecentFunding.favorable":
      "No recent funding, most recent is from {latestYear}, more than {minTimeAgo} years ago",
    "fhe.tooRecentFunding.unfavorable":
      "Recent funding received, most recent year is from {latestYear}, less than {minTimeAgo} years ago",
    "fhe.tooManyInstances.favorable":
      "Company has been funded {count} times, within the maximum of {maxAllowed} times",
    "fhe.tooManyInstances.unfavorable":
      "Company has been funded {count} times, exceeding the maximum of {maxAllowed} times",
    "fhe.noFundingHistory.favorable": "Company has not been funded before.",
    "fhe.noRulesToPerform.n/a": "All rules have been disabled, Funding history not assessed.",
  },

  fi: {
    // General translations
    home: "Koti",
    settings: "Asetukset",
    about: "Tietoja",
    settings_description: "Hallinnoi sovelluksen asetuksia täällä.",
    dark_mode: "Tumma tila",
    language: "Kieli",
    finnish: "Suomi",
    english: "Englanti",
    menu: "Valikko",
    input_title: "Rahoitusarviointityökalu",
    processing_input: "Käsitellään syötettäsi...",
    project_description_placeholder: "Projektin kuvaus (vähintään {min} merkkiä)",
    business_id_or_company_name: "Y-tunnus tai yrityksen nimi",
    financial_information_label: "Taloustiedot osio",
    is_startup_or_rd_driven: "Onko yritys startup tai T&K-painotteinen?",
    paste_financial_data: "Liitä taloustiedot Kauppalehden taloustiedot-taulukosta.",
    open_kauppalehti: "Avaa yrityksen tiedot Kauppalehdessä",
    parsing_failed_financial_data:
      "Taloustietojen lukeminen epäonnistui. Tarkista liitetyn datan muoto.",
    add_data_manually: "Lisää taloustiedot manuaalisesti",
    paste_from_kauppalehti: "Liitä Kauppalehdestä",
    financial_data_synced: "Taloustiedot lisätty onnistuneesti.",
    revenues: "Liikevaihdot",
    profits: "Liikevoitot",
    clear_financial_data: "Tyhjennä taloustiedot",
    save_financial_data: "Tallenna taloustiedot",
    submit: "Lähetä",
    project_budget_placeholder: "Projektin budjetti (vähintään {min} €)",
    requested_funding_placeholder: "Haettava rahoitus (vähintään {min} €)",
    description_placeholder: "Kuvaus (vähintään {min} merkkiä)",
    project_assessment_results: "Projektin arvioinnin tulokset",
    innovation: "Innovaatio",
    overall_assessment: "Kokonaisarvio",
    strategic_fit: "Strateginen sopivuus",
    clarity: "Selkeys",
    relevancy: "Relevanssi",
    company_evaluations: "Yritysten arvioinnit",
    llm_feedback: "Palaute tekoälyltä projekti-ideasta",
    llm_role_feedback: "Palaute tekoälyltä yrityksen roolista",
    no_feedback_available:
      "Jotain meni pieleen palautteen luomisen aikana, joten palautetta ei ole saatavilla.",
    loading: "Ladataan...",

    // About page translations
    about_title: "Rahoitusarviointityökalu",
    about_overview_title: "Yleiskuvaus",
    about_overview: "Tämä työkalu on kehitetty yhteistyössä Solitan ja TAMKin kanssa.",
    about_overview2:
      "Tarkoitus on demonstroida miten rahoitusorganisaatiot arvioivat T&K- ja/tai innovaatioprojekteja korostamalla projektin vahvuuksia, riskejä ja soveltuvuutta rahoitukseen.",
    about_overview3:
      "Kaikki tulokset ovat suuntaa-antavia, eivätkä takaa tai estä rahoituksen myöntämistä.",
    about_criteria_title: "Mitä työkalu arvioi",
    about_criteria: "Arviointi kattaa useita projektin ja osallistuvien yritysten osa-alueita:",
    about_criterialist_profit:
      "Mikä on yrityksen nykyinen taloudellinen tila? Miten se on suoriutunut historiallisesti?",
    about_criterialist_capital: "Onko yritys saanut jo liikaa rahoitusta?",
    about_criterialist_strategic:
      "Kuinka innovatiivinen projekti on? Kuinka hyvin se sopii julkisen rahoituksen tyypillisiin strategisiin tavoitteisiin?",
    about_criterialist_skills: "Onko jokaisen yrityksen rooli selkeä ja relevantti?",
    about_submitting2:
      "Näet pisteet ja analyysit kullekin yritykselle sekä koko projektille, mukaan lukien tekstimuotoisen palautteen projektikuvauksesta ja yritysten rooleista.",
    about_usage_title: "Kuinka käyttää työkalua",
    about_usagelist_projectdesc: "Kirjoita projektikuvaus, joka selittää tavoitteesi.",
    about_usagelist_businessID: "Täytä yrityksen Y-tunnus tai nimi.",
    about_usagelist_budget: "Määritä yrityksen budjetti ja haettava rahoitus.",
    about_usagelist_companydesc: "Anna lyhyt kuvaus yrityksen roolista projektissa.",
    about_usagelist_kauppalehti:
      "Jos haluat että yrityksen taloudellista riskiä arvioidaan, voit syöttää taloustiedot manuaalisesti tai kopioimalla ne Kauppalehti.fi:stä.",
    about_usagelist_startup_or_rd:
      "Voit halutessasi merkitä yrityksen startupiksi tai T&K-painotteiseksi. Jos näin on tehty, taloudellista riskiä ei arvioida ja rahoitushistorian arvioinnissa käytetään eri raja-arvoja.",
    about_usagelist_adding_new_companies:
      "Uusia yrityksiä voi lisätä projektiin klikkaamalla + -painiketta.",
    about_disclaimer: "Vastuuvapauslauseke",
    about_no_affiliation:
      "Tämä työkalu toimii itsenäisesti eikä ole yhteydessä Kauppalehteen tai mihinkään rahoitusorganisaatioon.",
    about_open_source: "Tämä web-sovellus on avoimen lähdekoodin projekti: ",
    about_open_source_link: "Katso koodi GitHubissa.",
    about_other_info: "Muuta hyödyllistä tietoa",

    // Error messages
    error_INVALID_BUSINESS_ID_FORMAT: "Y-tunnuksen muoto on virheellinen.",
    error_INVALID_BUSINESS_ID_CHECK_DIGIT: "Y-tunnuksen tarkistusnumero on virheellinen.",
    error_BUSINESS_IDS_NOT_UNIQUE: "Jokaisen Y-tunnuksen täytyy olla yksilöllinen konsortiossa.",
    error_REQUESTED_FUNDING_EXCEEDS_BUDGET:
      "Haettava rahoitus ei voi olla suurempi kuin projektin budjetti.",
    error_REQUESTED_FUNDING_TOO_HIGH_RELATIVE_TO_BUDGET:
      "Haettava rahoitus voi olla enintään {percent} % budjetista.",
    error_TOO_SMALL: "Syötetty arvo on liian pieni.",
    error_TOO_BIG: "Syötetty arvo on liian suuri.",
    error_TOO_SHORT: "Syötetty teksti on liian lyhyt.",
    error_TOO_LONG: "Syötetty teksti on liian pitkä.",
    error_INVALID_REVENUE_ENTRIES_COUNT: "Anna oikea määrä liikevaihto-rivejä.",
    error_INVALID_PROFIT_ENTRIES_COUNT: "Anna oikea määrä liiketulos-rivejä.",
    error_REQUIRED_FIELD_MISSING: "Kenttä on pakollinen.",
    error_UNKNOWN_ERROR: "Tuntematon virhe tapahtui. Tarkista syöte.",

    // Form configuration
    show_advanced_configuration: "Näytä lisäasetukset",
    reset_to_defaults: "Palauta oletusarvot",
    financial_risk_analysis:
      "Taloudellisen riskin analyysi (Ei sovelleta startup- tai T&K-painotteisille yrityksille)",
    funding_history_analysis: "Rahoitushistorian analyysi",
    weights_configuration: "Painotusten määrittely",
    company_related_weights: "Yritykseen liittyvät painotukset",
    project_related_weights: "Projektiin liittyvät painotukset",
    weight: "Säännön painotus",
    in_use_question: "Käytössä?",

    // Dynamic config keys (rule names and params)
    financialRisk: "Taloudellinen riski",
    "financialRisk.consecutiveLosses": "Peräkkäiset tappiot",
    "financialRisk.consecutiveLosses.maxAllowedLossYears": "Suurin sallittu (vuosia)",
    "financialRisk.consecutiveLosses.startingIndex": "Aloitusindeksi",
    "financialRisk.consecutiveLosses.startingIndex.tooltip":
      "Vuoden indeksi, josta peräkkäisten tappioiden laskenta alkaa (0 = alusta).",
    "financialRisk.lowProfitMargin": "Matala voittomarginaali",
    "financialRisk.lowProfitMargin.minMarginPercent": "Voittomarginaalin raja (%)",
    "financialRisk.highRevenueVolatility": "Korkea liikevaihdon volatiliteetti",
    "financialRisk.highRevenueVolatility.maxVolatilityPercent": "Volatiliteetin raja (%)",
    "financialRisk.revenueNotGrowing": "Liikevaihto ei kasva",
    "financialRisk.revenueNotGrowing.consecutiveYearsWithoutGrowth":
      "Peräkkäiset vuodet ilman kasvua",
    "financialRisk.revenueNotGrowing.growthRateThreshold": "Kasvuvauhdin raja (%)",
    "financialRisk.revenueNotGrowing.growthRateThreshold.tooltip":
      "Minimikasvuvauhti (%) edelliseen vuoteen verrattuna, joka lasketaan kasvuksi.",
    "financialRisk.unrealisticBudget": "Epärealistinen budjetti",
    "financialRisk.unrealisticBudget.budgetToRevenueRatio":
      "Suurin sallittu budjetin ja liikevaihdon suhde (%)",
    "financialRisk.unrealisticBudget.budgetToRevenueRatio.tooltip":
      "Suurin sallittu suhde projektin budjetin ja viimeisimmän vuotuisen liikevaihdon välillä",

    fundingHistory: "Rahoitushistoria",
    "fundingHistory.tooRecentFunding": "Rahoitusta saatu liian äskettäin?",
    "fundingHistory.tooRecentFunding.minTimeAgo": "Liian äskettäisen raja (vuosina)",
    "fundingHistory.tooRecentFunding.startupMinTimeAgo":
      "Liian äskettäisen raja startupeille (vuosina)",
    "fundingHistory.tooRecentFunding.startupMinTimeAgo.tooltip":
      "Käytetään, kun yritys on merkitty startupiksi tai R&D-painotteiseksi.",
    "fundingHistory.tooManyInstances": "Rahoitusta saatu liian monta kertaa?",
    "fundingHistory.tooManyInstances.maxAllowed": "Suurin sallittu",
    "fundingHistory.tooManyInstances.maxAllowedForStartups": "Suurin sallittu startupeille",
    "fundingHistory.tooManyInstances.maxAllowedForStartups.tooltip":
      "Käytetään, kun yritys on merkitty startupiksi tai R&D-painotteiseksi.",

    // Financial risk and funding history results
    "n/a": "Ei arvioitu",
    none: "Ei yhtään",
    low: "Matala",
    medium: "Keskitaso",
    high: "Korkea",

    // Weight labels
    "weights.company.financialRisk": "Taloudellinen riski",
    "weights.company.fundingHistory": "Rahoitushistoria",
    "weights.company.descriptionClarity": "Kuvauksen selkeys",
    "weights.company.descriptionRelevancy": "Kuvauksen merkityksellisyys",
    "weights.project.allCompanyEvaluations": "Kaikki yritysarvioinnit",
    "weights.project.strategicFit": "Strateginen sopivuus",
    "weights.project.innovation": "Innovaatio",

    // Financial risk explanations
    "fre.consecutiveLosses.favorable":
      "{lossYears} peräkkäistä tappiovuotta on alle sallitun {maxAllowedLossYears} vuoden",
    "fre.consecutiveLosses.unfavorable":
      "{lossYears} peräkkäistä tappiovuotta on yli sallitun {maxAllowedLossYears} vuoden",
    "fre.lowProfitMargin.favorable":
      "Yrityksen voittomarginaali {averageMarginPercent} on yli vaaditun {minMarginPercent}",
    "fre.lowProfitMargin.unfavorable":
      "Yrityksen voittomarginaali {averageMarginPercent} on alle vaaditun {minMarginPercent}",
    "fre.highRevenueVolatility.favorable":
      "Liikevaihdon volatiliteetti {volatilityPercent} on alle sallitun {maxVolatilityPercent}",
    "fre.highRevenueVolatility.unfavorable":
      "Liikevaihdon volatiliteetti {volatilityPercent} on yli sallitun {maxVolatilityPercent}",
    "fre.revenueNotGrowing.favorable":
      "Liikevaihto ei ole kasvanut {foundYears} vuotena, alle sallitun {consecutiveYearsWithoutGrowth}",
    "fre.revenueNotGrowing.unfavorable":
      "Liikevaihto ei ole kasvanut {foundYears} vuotena, yli sallitun {consecutiveYearsWithoutGrowth}",
    "fre.revenueNotGrowing.purpose":
      "Liikevaihdon kasvun puute viittaa liiketoiminnan laajentumisen pysähtymiseen.",
    "fre.unrealisticBudget.unfavorable":
      "Budjetin suhde liikevaihtoon {ratio} on yli sallitun {budgetToRevenueRatio}",
    "fre.unrealisticBudget.purpose":
      "Epärealistinen budjetti on itsessään taloudellisesti riskialtis.",
    "fre.noFinancialData.n/a": "Taloustietoja ei ole saatavilla. Taloudellista riskiä ei arvioida.",
    "fre.noValidRevenueData.unfavorable":
      "Taloustiedoissa ei ole liikevaihtoa, joten taloudellinen riski on korkea.",
    "fre.startupOrRDDriven.n/a":
      "Yritys on merkitty startupiksi tai R&D-painotteiseksi. Taloudellista riskiä ei arvioida.",
    "fre.noRulesToPerform.n/a":
      "Kaikki säännöt on poistettu käytöstä. Taloudellista riskiä ei arvioida.",

    // Funding history explanations
    "fhe.tooRecentFunding.favorable":
      "Ei viimeaikaista rahoitusta, viimeisin vuodelta {latestYear}, yli {minTimeAgo} vuotta sitten",
    "fhe.tooRecentFunding.unfavorable":
      "Rahoitusta saatu viimeaikoina, viimeisin vuodelta {latestYear}, alle {minTimeAgo} vuotta sitten",
    "fhe.tooManyInstances.unfavorable":
      "Yritys on saanut rahoitusta jo {count} kertaa, yli maksimin {maxAllowed} kertaa",
    "fhe.tooManyInstances.favorable":
      "Yritystä on rahoitettu vasta {count} kertaa, alle maksimin {maxAllowed} kertaa",
    "fhe.noFundingHistory.favorable": "Yritys ei ole saanut rahoitusta aiemmin.",
    "fhe.noRulesToPerform.n/a":
      "Kaikki säännöt on poistettu käytöstä. Rahoitushistoriaa ei arvioida.",
  },
} as const;

export type TranslationKey = keyof (typeof translations)["en"];
