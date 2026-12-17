import { Fragment as e, useCallback as t, useEffect as n, useLayoutEffect as r, useMemo as i, useRef as a, useState as o } from "react";
import { useLocation as s, useNavigate as c, useSearchParams as l } from "react-router-dom";
import * as u from "@indramesh/plugin-api";
import { Button as d, CheckboxField as f, DropdownMenu as p, DropdownMenuItem as m, EmptyState as h, FormField as g, LucideIcon as _, PageHeader as ee, SelectInput as te, TextInput as v, api as y, extractErrorMessage as ne, injectPluginStyles as re, serializeRepeatedParams as b, useCan as ie, useFormatDate as ae, useFormatDateTime as oe, useFormatTime as se, usePluginTranslation as ce, useTask as x, useTranslation as le } from "@indramesh/plugin-api";
import { Fragment as S, jsx as C, jsxs as w } from "react/jsx-runtime";
// locales/en.json
var ue = {
	"nav.label": "System logs",
	"page.title": "System logs",
	"page.description": "Search and follow log lines from every service of this installation.",
	"action.search": "Search",
	"range.last_15m": "Last 15 minutes",
	"range.last_1h": "Last hour",
	"range.last_6h": "Last 6 hours",
	"range.last_24h": "Last 24 hours",
	"range.custom": "Custom range",
	"field.range": "Time range",
	"field.from": "From",
	"field.to": "To",
	"field.text_label": "Message contains",
	"field.text_placeholder": "Exact text, not case-sensitive",
	"field.request_id": "Request ID",
	"field.task_id": "Task ID",
	"filter.services": "Services",
	"filter.levels": "Levels",
	"filter.categories": "Categories",
	"filter.services_all": "Services: All",
	"filter.services_one": "Services: {{value}}",
	"filter.services_selected_one": "Services: {{count}} selected",
	"filter.services_selected_other": "Services: {{count}} selected",
	"filter.levels_all": "Levels: All",
	"filter.levels_one": "Levels: {{value}}",
	"filter.levels_selected_one": "Levels: {{count}} selected",
	"filter.levels_selected_other": "Levels: {{count}} selected",
	"filter.categories_all": "Categories: All",
	"filter.categories_one": "Categories: {{value}}",
	"filter.categories_selected_one": "Categories: {{count}} selected",
	"filter.categories_selected_other": "Categories: {{count}} selected",
	"filter.all": "All",
	"draft.hint": "Changes apply when you search.",
	"volume.heading": "Log volume",
	"volume.error": "Log volume could not be loaded.",
	"bucket.action_one": "Search {{start}} to {{end}}: {{count}} line",
	"bucket.action_other": "Search {{start}} to {{end}}: {{count}} lines",
	"level.other": "Other",
	"results.heading": "Log lines",
	"results.summary_one": "{{count}} matching lines",
	"results.summary_other": "{{count}} matching lines",
	"results.summary_limited": "Newest {{shown}} of {{total}} matching lines",
	"action.load_older": "Load older lines",
	"live.toggle": "Follow live",
	"live.unavailable": "Live tail needs a time range that ends now. Choose a \"Last …\" range and search.",
	"live.new_lines_one": "{{count}} new line",
	"live.new_lines_other": "{{count}} new lines",
	"row.details_show": "Show details",
	"row.details_hide": "Hide details",
	"details.time": "Time",
	"details.service": "Service",
	"details.level": "Level",
	"details.category": "Category",
	"details.logger": "Logger",
	"pivot.request": "Show all lines for request {{id}}",
	"pivot.task": "Show all lines for task {{id}}",
	"grafana.link": "Open in Grafana Explore",
	"grafana.hint": "Opens in a new tab. Grafana uses its own sign-in.",
	"task.action": "Open system logs",
	"empty.title": "No matching log lines",
	"empty.body": "Nothing was logged for these filters between {{start}} and {{end}}. Widen the time range or remove filters.",
	"empty.action": "Remove filters",
	"state.not_configured.title": "Log search is not set up",
	"state.not_configured.body": "This installation has no log store connected for searching. Ask an administrator to configure the Loki connection of the log-explorer plugin.",
	"state.starting.title": "Log store is starting",
	"state.starting.body": "The log store answers but is not ready yet. After a restart this usually takes less than a minute. This page checks again on its own.",
	"state.unreachable.title": "Log store not reachable",
	"state.unreachable.body": "The log store did not respond, so no lines can be shown. Try again in a moment. If it keeps failing, ask an administrator to check the Loki service.",
	"state.unreachable.action": "Try again",
	"state.external.title": "Logs go to an external system",
	"state.external.body": "This installation sends its logs only to an external log platform, so they cannot be searched here. Use your organization's log tool to view them.",
	"connection.interrupted": "Connection interrupted. Loaded lines stay visible; retrying automatically.",
	"marker.gap": "Lines between {{start}} and {{end}} may be missing. Search again to reload this period.",
	"marker.evicted_one": "{{count}} older line was removed from view to keep live tail fast. Load older lines to bring it back.",
	"marker.evicted_other": "{{count}} older lines were removed from view to keep live tail fast. Load older lines to bring them back.",
	"notice.range_shortened": "The time range was shortened to {{duration}}, the maximum for one search.",
	"notice.retention": "Lines before {{date}} are no longer stored. Results start there.",
	"notice.task_window": "Showing the run of task {{id}} with {{margin}} before and after.",
	"notice.task_window_fallback": "This task has no recorded run times. Showing the period after its creation.",
	"error.search_rejected": "The search could not be run: {{reason}} Fix the filter and search again.",
	"error.list_load_failed": "Log lines could not be loaded. Try again.",
	"loading.lines": "Loading log lines…"
}, de = {
	"nav.label": "System-Logs",
	"page.title": "System-Logs",
	"page.description": "Logzeilen aller Dienste dieser Installation durchsuchen und verfolgen.",
	"action.search": "Suchen",
	"range.last_15m": "Letzte 15 Minuten",
	"range.last_1h": "Letzte Stunde",
	"range.last_6h": "Letzte 6 Stunden",
	"range.last_24h": "Letzte 24 Stunden",
	"range.custom": "Eigener Zeitraum",
	"field.range": "Zeitraum",
	"field.from": "Von",
	"field.to": "Bis",
	"field.text_label": "Nachricht enthält",
	"field.text_placeholder": "Genauer Text, ohne Groß-/Kleinschreibung",
	"field.request_id": "Request-ID",
	"field.task_id": "Task-ID",
	"filter.services": "Dienste",
	"filter.levels": "Level",
	"filter.categories": "Kategorien",
	"filter.services_all": "Dienste: Alle",
	"filter.services_one": "Dienste: {{value}}",
	"filter.services_selected_one": "Dienste: {{count}} ausgewählt",
	"filter.services_selected_other": "Dienste: {{count}} ausgewählt",
	"filter.levels_all": "Level: Alle",
	"filter.levels_one": "Level: {{value}}",
	"filter.levels_selected_one": "Level: {{count}} ausgewählt",
	"filter.levels_selected_other": "Level: {{count}} ausgewählt",
	"filter.categories_all": "Kategorien: Alle",
	"filter.categories_one": "Kategorien: {{value}}",
	"filter.categories_selected_one": "Kategorien: {{count}} ausgewählt",
	"filter.categories_selected_other": "Kategorien: {{count}} ausgewählt",
	"filter.all": "Alle",
	"draft.hint": "Änderungen gelten nach „Suchen“.",
	"volume.heading": "Log-Volumen",
	"volume.error": "Log-Volumen konnte nicht geladen werden.",
	"bucket.action_one": "{{start}} bis {{end}} durchsuchen: {{count}} Zeile",
	"bucket.action_other": "{{start}} bis {{end}} durchsuchen: {{count}} Zeilen",
	"level.other": "Sonstige",
	"results.heading": "Logzeilen",
	"results.summary_one": "{{count}} passende Zeilen",
	"results.summary_other": "{{count}} passende Zeilen",
	"results.summary_limited": "Neueste {{shown}} von {{total}} passenden Zeilen",
	"action.load_older": "Ältere Zeilen laden",
	"live.toggle": "Live verfolgen",
	"live.unavailable": "Live-Verfolgung braucht einen Zeitraum bis jetzt. Wählen Sie einen „Letzte …“-Zeitraum und suchen Sie.",
	"live.new_lines_one": "{{count}} neue Zeile",
	"live.new_lines_other": "{{count}} neue Zeilen",
	"row.details_show": "Details anzeigen",
	"row.details_hide": "Details ausblenden",
	"details.time": "Zeit",
	"details.service": "Dienst",
	"details.level": "Level",
	"details.category": "Kategorie",
	"details.logger": "Logger",
	"pivot.request": "Alle Zeilen für Request {{id}}",
	"pivot.task": "Alle Zeilen für Task {{id}}",
	"grafana.link": "In Grafana Explore öffnen",
	"grafana.hint": "Öffnet in neuem Tab. Grafana hat eine eigene Anmeldung.",
	"task.action": "System-Logs öffnen",
	"empty.title": "Keine passenden Logzeilen",
	"empty.body": "Für diese Filter wurde zwischen {{start}} und {{end}} nichts geloggt. Erweitern Sie den Zeitraum oder entfernen Sie Filter.",
	"empty.action": "Filter entfernen",
	"state.not_configured.title": "Log-Suche ist nicht eingerichtet",
	"state.not_configured.body": "Für diese Installation ist kein durchsuchbarer Log-Speicher angebunden. Bitten Sie einen Administrator, die Loki-Verbindung des Plugins log-explorer zu konfigurieren.",
	"state.starting.title": "Log-Speicher startet noch",
	"state.starting.body": "Der Log-Speicher antwortet, ist aber noch nicht bereit. Nach einem Neustart dauert das meist weniger als eine Minute. Diese Seite prüft automatisch erneut.",
	"state.unreachable.title": "Log-Speicher nicht erreichbar",
	"state.unreachable.body": "Der Log-Speicher hat nicht geantwortet, daher können keine Zeilen angezeigt werden. Versuchen Sie es gleich erneut. Bleibt der Fehler, bitten Sie einen Administrator, den Loki-Dienst zu prüfen.",
	"state.unreachable.action": "Erneut versuchen",
	"state.external.title": "Logs gehen an ein externes System",
	"state.external.body": "Diese Installation sendet ihre Logs nur an eine externe Log-Plattform, daher sind sie hier nicht durchsuchbar. Nutzen Sie das Log-Werkzeug Ihrer Organisation.",
	"connection.interrupted": "Verbindung unterbrochen. Geladene Zeilen bleiben sichtbar; neuer Versuch erfolgt automatisch.",
	"marker.gap": "Zeilen zwischen {{start}} und {{end}} fehlen möglicherweise. Suchen Sie erneut, um diesen Zeitraum neu zu laden.",
	"marker.evicted_one": "{{count}} ältere Zeile wurde ausgeblendet, damit die Live-Verfolgung schnell bleibt. Mit „Ältere Zeilen laden“ holen Sie sie zurück.",
	"marker.evicted_other": "{{count}} ältere Zeilen wurden ausgeblendet, damit die Live-Verfolgung schnell bleibt. Mit „Ältere Zeilen laden“ holen Sie sie zurück.",
	"notice.range_shortened": "Der Zeitraum wurde auf {{duration}} gekürzt, das Maximum pro Suche.",
	"notice.retention": "Zeilen vor {{date}} sind nicht mehr gespeichert. Die Ergebnisse beginnen dort.",
	"notice.task_window": "Laufzeit von Task {{id}} mit {{margin}} davor und danach.",
	"notice.task_window_fallback": "Dieser Task hat keine erfassten Laufzeiten. Gezeigt wird der Zeitraum nach seiner Erstellung.",
	"error.search_rejected": "Die Suche konnte nicht ausgeführt werden: {{reason}} Korrigieren Sie den Filter und suchen Sie erneut.",
	"error.list_load_failed": "Logzeilen konnten nicht geladen werden. Versuchen Sie es erneut.",
	"loading.lines": "Logzeilen werden geladen…"
}, fe = {
	"nav.label": "Registros del sistema",
	"page.title": "Registros del sistema",
	"page.description": "Busque y siga las líneas de registro de todos los servicios de esta instalación.",
	"action.search": "Buscar",
	"range.last_15m": "Últimos 15 minutos",
	"range.last_1h": "Última hora",
	"range.last_6h": "Últimas 6 horas",
	"range.last_24h": "Últimas 24 horas",
	"range.custom": "Intervalo personalizado",
	"field.range": "Intervalo de tiempo",
	"field.from": "Desde",
	"field.to": "Hasta",
	"field.text_label": "El mensaje contiene",
	"field.text_placeholder": "Texto exacto, sin distinguir mayúsculas y minúsculas",
	"field.request_id": "ID de solicitud",
	"field.task_id": "ID de tarea",
	"filter.services": "Servicios",
	"filter.levels": "Niveles",
	"filter.categories": "Categorías",
	"filter.services_all": "Servicios: todos",
	"filter.services_one": "Servicios: {{value}}",
	"filter.services_selected_one": "Servicios: {{count}} seleccionado",
	"filter.services_selected_other": "Servicios: {{count}} seleccionados",
	"filter.levels_all": "Niveles: todos",
	"filter.levels_one": "Niveles: {{value}}",
	"filter.levels_selected_one": "Niveles: {{count}} seleccionado",
	"filter.levels_selected_other": "Niveles: {{count}} seleccionados",
	"filter.categories_all": "Categorías: todas",
	"filter.categories_one": "Categorías: {{value}}",
	"filter.categories_selected_one": "Categorías: {{count}} seleccionada",
	"filter.categories_selected_other": "Categorías: {{count}} seleccionadas",
	"filter.all": "Todos",
	"draft.hint": "Los cambios se aplican al buscar.",
	"volume.heading": "Volumen de registros",
	"volume.error": "No se pudo cargar el volumen de registros.",
	"bucket.action_one": "Buscar de {{start}} a {{end}}: {{count}} línea",
	"bucket.action_other": "Buscar de {{start}} a {{end}}: {{count}} líneas",
	"level.other": "Otros",
	"results.heading": "Líneas de registro",
	"results.summary_one": "{{count}} línea coincidente",
	"results.summary_other": "{{count}} líneas coincidentes",
	"results.summary_limited": "Las {{shown}} más recientes de {{total}} líneas coincidentes",
	"action.load_older": "Cargar líneas anteriores",
	"live.toggle": "Seguir en vivo",
	"live.unavailable": "El seguimiento en vivo necesita un intervalo que termine ahora. Seleccione un intervalo \"Últimos…\" y busque.",
	"live.new_lines_one": "{{count}} línea nueva",
	"live.new_lines_other": "{{count}} líneas nuevas",
	"row.details_show": "Mostrar detalles",
	"row.details_hide": "Ocultar detalles",
	"details.time": "Hora",
	"details.service": "Servicio",
	"details.level": "Nivel",
	"details.category": "Categoría",
	"details.logger": "Logger",
	"pivot.request": "Mostrar todas las líneas de la solicitud {{id}}",
	"pivot.task": "Mostrar todas las líneas de la tarea {{id}}",
	"grafana.link": "Abrir en Grafana Explore",
	"grafana.hint": "Se abre en una pestaña nueva. Grafana utiliza su propio inicio de sesión.",
	"task.action": "Abrir los registros del sistema",
	"empty.title": "No hay líneas de registro coincidentes",
	"empty.body": "No se registró nada para estos filtros entre {{start}} y {{end}}. Amplíe el intervalo o elimine filtros.",
	"empty.action": "Eliminar filtros",
	"state.not_configured.title": "La búsqueda de registros no está configurada",
	"state.not_configured.body": "Esta instalación no tiene conectado ningún almacén de registros para la búsqueda. Pida a un administrador que configure la conexión de Loki del plugin log-explorer.",
	"state.starting.title": "El almacén de logs se está iniciando",
	"state.starting.body": "El almacén de logs responde, pero aún no está listo. Tras un reinicio suele tardar menos de un minuto. Esta página vuelve a comprobarlo sola.",
	"state.unreachable.title": "Almacén de registros inaccesible",
	"state.unreachable.body": "El almacén de registros no respondió, por lo que no se pueden mostrar líneas. Vuelva a intentarlo en un momento. Si el fallo persiste, pida a un administrador que revise el servicio de Loki.",
	"state.unreachable.action": "Reintentar",
	"state.external.title": "Los registros van a un sistema externo",
	"state.external.body": "Esta instalación envía sus registros solo a una plataforma de registros externa, por lo que no se pueden buscar aquí. Utilice la herramienta de registros de su organización para consultarlos.",
	"connection.interrupted": "Conexión interrumpida. Las líneas cargadas siguen visibles; se reintenta automáticamente.",
	"marker.gap": "Es posible que falten líneas entre {{start}} y {{end}}. Vuelva a buscar para recargar este período.",
	"marker.evicted_one": "Se quitó de la vista {{count}} línea anterior para mantener rápido el seguimiento en vivo. Cargue las líneas anteriores para recuperarla.",
	"marker.evicted_other": "Se quitaron de la vista {{count}} líneas anteriores para mantener rápido el seguimiento en vivo. Cargue las líneas anteriores para recuperarlas.",
	"notice.range_shortened": "El intervalo se redujo a {{duration}}, el máximo para una búsqueda.",
	"notice.retention": "Las líneas anteriores a {{date}} ya no se almacenan. Los resultados comienzan allí.",
	"notice.task_window": "Se muestra la ejecución de la tarea {{id}} con {{margin}} antes y después.",
	"notice.task_window_fallback": "Esta tarea no tiene tiempos de ejecución registrados. Se muestra el período posterior a su creación.",
	"error.search_rejected": "No se pudo ejecutar la búsqueda: {{reason}} Corrija el filtro y vuelva a buscar.",
	"error.list_load_failed": "No se pudieron cargar las líneas de registro. Vuelva a intentarlo.",
	"loading.lines": "Cargando líneas de registro…"
}, pe = {
	"nav.label": "Journaux système",
	"page.title": "Journaux système",
	"page.description": "Recherchez et suivez les lignes de journal de tous les services de cette installation.",
	"action.search": "Rechercher",
	"range.last_15m": "15 dernières minutes",
	"range.last_1h": "Dernière heure",
	"range.last_6h": "6 dernières heures",
	"range.last_24h": "24 dernières heures",
	"range.custom": "Plage personnalisée",
	"field.range": "Plage horaire",
	"field.from": "De",
	"field.to": "À",
	"field.text_label": "Le message contient",
	"field.text_placeholder": "Texte exact, sans distinction de casse",
	"field.request_id": "ID de requête",
	"field.task_id": "ID de tâche",
	"filter.services": "Services",
	"filter.levels": "Niveaux",
	"filter.categories": "Catégories",
	"filter.services_all": "Services : tous",
	"filter.services_one": "Services : {{value}}",
	"filter.services_selected_one": "Services : {{count}} sélectionné",
	"filter.services_selected_other": "Services : {{count}} sélectionnés",
	"filter.levels_all": "Niveaux : tous",
	"filter.levels_one": "Niveaux : {{value}}",
	"filter.levels_selected_one": "Niveaux : {{count}} sélectionné",
	"filter.levels_selected_other": "Niveaux : {{count}} sélectionnés",
	"filter.categories_all": "Catégories : toutes",
	"filter.categories_one": "Catégories : {{value}}",
	"filter.categories_selected_one": "Catégories : {{count}} sélectionnée",
	"filter.categories_selected_other": "Catégories : {{count}} sélectionnées",
	"filter.all": "Tous",
	"draft.hint": "Les modifications s'appliquent lors de la recherche.",
	"volume.heading": "Volume de journaux",
	"volume.error": "Le volume de journaux n'a pas pu être chargé.",
	"bucket.action_one": "Rechercher de {{start}} à {{end}} : {{count}} ligne",
	"bucket.action_other": "Rechercher de {{start}} à {{end}} : {{count}} lignes",
	"level.other": "Autres",
	"results.heading": "Lignes de journal",
	"results.summary_one": "{{count}} ligne correspondante",
	"results.summary_other": "{{count}} lignes correspondantes",
	"results.summary_limited": "{{shown}} plus récentes sur {{total}} lignes correspondantes",
	"action.load_older": "Charger les lignes plus anciennes",
	"live.toggle": "Suivre en direct",
	"live.unavailable": "Le suivi en direct nécessite une plage horaire se terminant maintenant. Choisissez une plage « Dernières … » et lancez la recherche.",
	"live.new_lines_one": "{{count}} nouvelle ligne",
	"live.new_lines_other": "{{count}} nouvelles lignes",
	"row.details_show": "Afficher les détails",
	"row.details_hide": "Masquer les détails",
	"details.time": "Heure",
	"details.service": "Service",
	"details.level": "Niveau",
	"details.category": "Catégorie",
	"details.logger": "Logger",
	"pivot.request": "Afficher toutes les lignes de la requête {{id}}",
	"pivot.task": "Afficher toutes les lignes de la tâche {{id}}",
	"grafana.link": "Ouvrir dans Grafana Explore",
	"grafana.hint": "S'ouvre dans un nouvel onglet. Grafana dispose de sa propre connexion.",
	"task.action": "Ouvrir les journaux système",
	"empty.title": "Aucune ligne de journal correspondante",
	"empty.body": "Aucune entrée n'a été journalisée pour ces filtres entre {{start}} et {{end}}. Élargissez la plage horaire ou retirez des filtres.",
	"empty.action": "Retirer les filtres",
	"state.not_configured.title": "La recherche de journaux n'est pas configurée",
	"state.not_configured.body": "Cette installation n'a aucun stockage de journaux connecté pour la recherche. Demandez à un administrateur de configurer la connexion Loki du plugin log-explorer.",
	"state.starting.title": "Le stockage des journaux démarre",
	"state.starting.body": "Le stockage des journaux répond mais n'est pas encore prêt. Après un redémarrage, cela prend généralement moins d'une minute. Cette page vérifie de nouveau d'elle-même.",
	"state.unreachable.title": "Stockage de journaux inaccessible",
	"state.unreachable.body": "Le stockage de journaux n'a pas répondu, aucune ligne ne peut donc être affichée. Réessayez dans un instant. Si le problème persiste, demandez à un administrateur de vérifier le service Loki.",
	"state.unreachable.action": "Réessayer",
	"state.external.title": "Les journaux sont envoyés à un système externe",
	"state.external.body": "Cette installation envoie ses journaux uniquement à une plateforme de journaux externe, ils ne peuvent donc pas être recherchés ici. Utilisez l'outil de journaux de votre organisation pour les consulter.",
	"connection.interrupted": "Connexion interrompue. Les lignes chargées restent visibles ; nouvelle tentative automatique.",
	"marker.gap": "Des lignes entre {{start}} et {{end}} peuvent manquer. Relancez la recherche pour recharger cette période.",
	"marker.evicted_one": "{{count}} ligne plus ancienne a été retirée de la vue pour garder le suivi en direct rapide. Chargez les lignes plus anciennes pour la récupérer.",
	"marker.evicted_other": "{{count}} lignes plus anciennes ont été retirées de la vue pour garder le suivi en direct rapide. Chargez les lignes plus anciennes pour les récupérer.",
	"notice.range_shortened": "La plage horaire a été réduite à {{duration}}, le maximum pour une recherche.",
	"notice.retention": "Les lignes antérieures au {{date}} ne sont plus conservées. Les résultats commencent à cette date.",
	"notice.task_window": "Affichage de l'exécution de la tâche {{id}} avec {{margin}} avant et après.",
	"notice.task_window_fallback": "Cette tâche n'a aucune durée d'exécution enregistrée. La période affichée commence après sa création.",
	"error.search_rejected": "La recherche n'a pas pu être exécutée : {{reason}} Corrigez le filtre et relancez la recherche.",
	"error.list_load_failed": "Les lignes de journal n'ont pas pu être chargées. Réessayez.",
	"loading.lines": "Chargement des lignes de journal…"
}, me = {
	"nav.label": "Registos do sistema",
	"page.title": "Registos do sistema",
	"page.description": "Pesquise e acompanhe linhas de registo de todos os serviços desta instalação.",
	"action.search": "Pesquisar",
	"range.last_15m": "Últimos 15 minutos",
	"range.last_1h": "Última hora",
	"range.last_6h": "Últimas 6 horas",
	"range.last_24h": "Últimas 24 horas",
	"range.custom": "Intervalo personalizado",
	"field.range": "Intervalo de tempo",
	"field.from": "De",
	"field.to": "Até",
	"field.text_label": "A mensagem contém",
	"field.text_placeholder": "Texto exato, sem distinção de maiúsculas/minúsculas",
	"field.request_id": "ID do pedido",
	"field.task_id": "ID da tarefa",
	"filter.services": "Serviços",
	"filter.levels": "Níveis",
	"filter.categories": "Categorias",
	"filter.services_all": "Serviços: Todos",
	"filter.services_one": "Serviços: {{value}}",
	"filter.services_selected_one": "Serviços: {{count}} selecionado",
	"filter.services_selected_other": "Serviços: {{count}} selecionados",
	"filter.levels_all": "Níveis: Todos",
	"filter.levels_one": "Níveis: {{value}}",
	"filter.levels_selected_one": "Níveis: {{count}} selecionado",
	"filter.levels_selected_other": "Níveis: {{count}} selecionados",
	"filter.categories_all": "Categorias: Todas",
	"filter.categories_one": "Categorias: {{value}}",
	"filter.categories_selected_one": "Categorias: {{count}} selecionada",
	"filter.categories_selected_other": "Categorias: {{count}} selecionadas",
	"filter.all": "Todos",
	"draft.hint": "As alterações aplicam-se ao pesquisar.",
	"volume.heading": "Volume de registos",
	"volume.error": "Não foi possível carregar o volume de registos.",
	"bucket.action_one": "Pesquisar {{start}} a {{end}}: {{count}} linha",
	"bucket.action_other": "Pesquisar {{start}} a {{end}}: {{count}} linhas",
	"level.other": "Outros",
	"results.heading": "Linhas de registo",
	"results.summary_one": "{{count}} linha correspondente",
	"results.summary_other": "{{count}} linhas correspondentes",
	"results.summary_limited": "{{shown}} mais recentes de {{total}} linhas correspondentes",
	"action.load_older": "Carregar linhas antigas",
	"live.toggle": "Acompanhar em direto",
	"live.unavailable": "O acompanhamento em direto requer um intervalo de tempo que termine agora. Escolha um intervalo \"Últimos …\" e pesquise.",
	"live.new_lines_one": "{{count}} nova linha",
	"live.new_lines_other": "{{count}} novas linhas",
	"row.details_show": "Mostrar detalhes",
	"row.details_hide": "Ocultar detalhes",
	"details.time": "Hora",
	"details.service": "Serviço",
	"details.level": "Nível",
	"details.category": "Categoria",
	"details.logger": "Logger",
	"pivot.request": "Mostrar todas as linhas do pedido {{id}}",
	"pivot.task": "Mostrar todas as linhas da tarefa {{id}}",
	"grafana.link": "Abrir no Grafana Explore",
	"grafana.hint": "Abre num novo separador. O Grafana tem a sua própria autenticação.",
	"task.action": "Abrir registos do sistema",
	"empty.title": "Nenhuma linha de registo correspondente",
	"empty.body": "Não foi registado nada para estes filtros entre {{start}} e {{end}}. Alargue o intervalo de tempo ou remova filtros.",
	"empty.action": "Remover filtros",
	"state.not_configured.title": "A pesquisa de registos não está configurada",
	"state.not_configured.body": "Esta instalação não tem nenhum armazenamento de registos ligado para pesquisa. Peça a um administrador que configure a ligação ao Loki do plugin log-explorer.",
	"state.starting.title": "O armazenamento de logs está a iniciar",
	"state.starting.body": "O armazenamento de logs responde, mas ainda não está pronto. Após um reinício, isto demora normalmente menos de um minuto. Esta página volta a verificar automaticamente.",
	"state.unreachable.title": "Armazenamento de registos inacessível",
	"state.unreachable.body": "O armazenamento de registos não respondeu, pelo que não é possível mostrar linhas. Tente novamente dentro de instantes. Se o problema persistir, peça a um administrador que verifique o serviço Loki.",
	"state.unreachable.action": "Tentar novamente",
	"state.external.title": "Os registos vão para um sistema externo",
	"state.external.body": "Esta instalação envia os seus registos apenas para uma plataforma de registos externa, pelo que não podem ser pesquisados aqui. Utilize a ferramenta de registos da sua organização para os consultar.",
	"connection.interrupted": "Ligação interrompida. As linhas carregadas continuam visíveis; nova tentativa automática.",
	"marker.gap": "Podem faltar linhas entre {{start}} e {{end}}. Pesquise novamente para recarregar este período.",
	"marker.evicted_one": "{{count}} linha antiga foi removida da vista para manter o acompanhamento em direto rápido. Carregue linhas antigas para a recuperar.",
	"marker.evicted_other": "{{count}} linhas antigas foram removidas da vista para manter o acompanhamento em direto rápido. Carregue linhas antigas para as recuperar.",
	"notice.range_shortened": "O intervalo de tempo foi reduzido para {{duration}}, o máximo por pesquisa.",
	"notice.retention": "As linhas anteriores a {{date}} já não são armazenadas. Os resultados começam aí.",
	"notice.task_window": "A mostrar a execução da tarefa {{id}} com {{margin}} antes e depois.",
	"notice.task_window_fallback": "Esta tarefa não tem tempos de execução registados. A mostrar o período após a sua criação.",
	"error.search_rejected": "Não foi possível executar a pesquisa: {{reason}} Corrija o filtro e pesquise novamente.",
	"error.list_load_failed": "Não foi possível carregar as linhas de registo. Tente novamente.",
	"loading.lines": "A carregar linhas de registo…"
}, he = {
	weekday: "long",
	day: "numeric",
	month: "long",
	year: "numeric"
};
function ge(e) {
	return new Intl.DateTimeFormat(e || "en", he);
}
function _e(e, t) {
	let n = e && typeof e.resolveDateLocale == "function" ? e.resolveDateLocale : null;
	return n ? n(t) : "en";
}
// explorer-state.js
var T = 9e5, ve = 3e3, ye = [
	3e3,
	6e3,
	12e3
], be = 3e4, xe = 2e3, Se = [
	2e3,
	4e3,
	8e3,
	16e3
], E = 3e4, D = 12e4, O = 9e5, k = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d{1,9})?)?(Z|[+-]\d{2}:?\d{2})$/, A = /^\d+$/;
function j(e) {
	return typeof e == "string" && A.test(e);
}
function Ce(e) {
	if (typeof e != "string" || !k.test(e)) return null;
	let t = Date.parse(e);
	return Number.isNaN(t) ? null : t;
}
var we = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d{1,9})?)?$/;
function M(e) {
	if (typeof e != "string" || e === "") return null;
	if (k.test(e)) {
		let t = Date.parse(e);
		return Number.isNaN(t) ? null : t;
	}
	if (we.test(e)) {
		let t = Date.parse(`${e}Z`);
		return Number.isNaN(t) ? null : t;
	}
	return null;
}
function N(e, t) {
	if (!e) return [];
	if (typeof e.getAll == "function") return e.getAll(t);
	let n = e[t];
	return n == null ? [] : Array.isArray(n) ? n : [n];
}
function P(e, t) {
	let n = N(e, t);
	if (n.length === 0) return "";
	let r = n[n.length - 1];
	return typeof r == "string" ? r : String(r);
}
function F(e) {
	let t = [];
	for (let n of e) {
		let e = typeof n == "string" ? n : "";
		e !== "" && (t.includes(e) || t.push(e));
	}
	return t;
}
function Te(e, t = Date.now()) {
	let n = Ce(P(e, "start")), r = Ce(P(e, "end")), i = n !== null && r !== null && r > n;
	return {
		service: F(N(e, "service")),
		level: F(N(e, "level")),
		category: F(N(e, "category")),
		text: P(e, "text"),
		request_id: P(e, "request_id"),
		task_id: P(e, "task_id"),
		start: new Date(i ? n : t - T).toISOString(),
		end: new Date(i ? r : t).toISOString()
	};
}
function Ee(e) {
	let t = new URLSearchParams();
	e?.start && t.set("start", e.start), e?.end && t.set("end", e.end);
	for (let n of e?.service ?? []) t.append("service", n);
	for (let n of e?.level ?? []) t.append("level", n);
	for (let n of e?.category ?? []) t.append("category", n);
	return e?.text && t.set("text", e.text), e?.request_id && t.set("request_id", e.request_id), e?.task_id && t.set("task_id", e.task_id), t;
}
function I(e, t = {}) {
	let n = {};
	return e?.start && (n.start = e.start), e?.end && (n.end = e.end), Array.isArray(e?.service) && e.service.length > 0 && (n.service = e.service), Array.isArray(e?.level) && e.level.length > 0 && (n.level = e.level), Array.isArray(e?.category) && e.category.length > 0 && (n.category = e.category), e?.text && (n.text = e.text), e?.request_id && (n.request_id = e.request_id), e?.task_id && (n.task_id = e.task_id), t.limit !== void 0 && t.limit !== null && (n.limit = t.limit), j(t.before) && (n.before = t.before), j(t.after) && (n.after = t.after), n;
}
function L(e) {
	return e && typeof e.id == "string" && e.id !== "" ? e.id : [
		e?.tsNs ?? "",
		e?.service ?? "",
		e?.level ?? "",
		e?.category ?? "",
		e?.message ?? ""
	].join("\0");
}
function De(e) {
	let t = /* @__PURE__ */ new Set(), n = [];
	for (let r of e ?? []) {
		let e = L(r);
		t.has(e) || (t.add(e), n.push(r));
	}
	return n;
}
function R(e, t, n = xe) {
	let r = Array.isArray(e) ? e : e?.lines ?? [], i = new Set(r.map(L)), a = [];
	for (let e of t ?? []) {
		let t = L(e);
		i.has(t) || (i.add(t), a.push(e));
	}
	let o = [...r, ...a], s = Number.isFinite(n) && n > 0 ? Math.floor(n) : xe, c = Math.max(0, o.length - s);
	return {
		lines: c > 0 ? o.slice(c) : o,
		evicted: c
	};
}
function Oe(e, t) {
	let n = e ?? [], r = /* @__PURE__ */ new Map();
	for (let e of t ?? []) {
		let t = Number.isInteger(e?.at) ? e.at : 0, i = Math.max(0, Math.min(n.length, t));
		r.has(i) || r.set(i, []), r.get(i).push(e);
	}
	let i = [];
	for (let e = 0; e <= n.length; e += 1) {
		for (let t of r.get(e) ?? []) i.push({
			id: `marker:${t.id}`,
			markerKind: t.kind,
			kind: t.kind,
			start: t.start,
			end: t.end,
			count: t.count
		});
		e < n.length && i.push(n[e]);
	}
	return i;
}
function z(e, t = {}) {
	let n = j(e) ? e : null, r = [];
	j(t.newestCursor) && r.push(t.newestCursor);
	for (let e of t.lines ?? []) j(e?.tsNs) && r.push(e.tsNs);
	for (let e of r) (n === null || BigInt(e) > BigInt(n)) && (n = e);
	let i = t.gap ? [{
		id: `gap:${t.gap.start}:${t.gap.end}`,
		kind: "gap",
		start: t.gap.start,
		end: t.gap.end
	}] : [];
	return {
		cursor: n,
		markers: i
	};
}
function B(e, t) {
	let n = setTimeout(e, t);
	return () => clearTimeout(n);
}
function ke({ poll: e, schedule: t = B, interval: n = ve, backoff: r = ye, maxBackoff: i = be, cap: a = xe } = {}) {
	let o = /* @__PURE__ */ new Set(), s = !1, c = !1, l = 0, u = null, d = [], f = 0, p = [], m = null, h = !1;
	function g() {
		return {
			active: s,
			interrupted: c,
			attempts: l,
			cursor: u,
			lines: d,
			evicted: f,
			markers: p
		};
	}
	function _() {
		let e = g();
		o.forEach((t) => {
			try {
				t(e);
			} catch {}
		});
	}
	function ee(e) {
		return typeof e == "function" ? (o.add(e), () => o.delete(e)) : () => {};
	}
	function te() {
		m &&= (m(), null);
	}
	function v(e) {
		te(), m = t(ne, e);
	}
	function y() {
		let e = Math.max(0, l - 1);
		return e < r.length ? r[e] : i;
	}
	async function ne() {
		if (!s || h) return;
		m = null, h = !0;
		let t = { cursor: u };
		try {
			let r = await e(t);
			if (!s) {
				h = !1;
				return;
			}
			let i = R({ lines: d }, r?.lines ?? [], a);
			d = i.lines, f += i.evicted;
			let o = z(u, {
				lines: r?.lines ?? [],
				newestCursor: r?.newestCursor ?? null,
				gap: r?.gap ?? null
			}), m = j(o.cursor) && (!j(u) || BigInt(o.cursor) > BigInt(u));
			j(o.cursor) && (u = o.cursor), o.markers.length > 0 && (p = [...p, ...o.markers]), l = 0, c = !1, h = !1, _(), r?.limited && m ? v(0) : v(n);
		} catch {
			if (!s) {
				h = !1;
				return;
			}
			l += 1, c = !0, h = !1, _(), v(y());
		}
	}
	function re({ cursor: e = null, lines: t = [] } = {}) {
		return s = !0, c = !1, l = 0, u = j(e) ? e : null, d = Array.isArray(t) ? t : [], f = 0, p = [], _(), ne(), g();
	}
	function b() {
		return s = !1, te(), _(), g();
	}
	return {
		start: re,
		stop: b,
		subscribe: ee,
		getSnapshot: g
	};
}
function Ae(e) {
	return e === "unreachable" || e === "starting";
}
function je({ check: e, schedule: t = B, backoff: n = Se, maxBackoff: r = E, isVisible: i = () => !0 } = {}) {
	let a = !1, o = 0, s = !1, c = null;
	function l() {
		c &&= (c(), null);
	}
	function u(e) {
		return e < n.length ? n[e] : r;
	}
	function d(e) {
		l(), c = t(f, e);
	}
	async function f() {
		if (!a || s) return;
		if (c = null, !i()) {
			d(r);
			return;
		}
		s = !0;
		let t = !1;
		try {
			t = await e() === !0;
		} catch {
			t = !1;
		} finally {
			s = !1;
		}
		a && (t ? a = !1 : (o += 1, d(u(o))));
	}
	function p() {
		a = !0, o = 0, d(u(0));
	}
	function m() {
		a = !1, l();
	}
	function h() {
		a && (o = 0, l(), f());
	}
	return {
		start: p,
		stop: m,
		kick: h
	};
}
function Me(e, t = Date.now()) {
	let n = e?.id ?? e?.taskId ?? null, r = e?.current_status ?? e?.status ?? null, i = r === "PENDING" || r === "RUNNING", a = M(e?.started_at), o = M(e?.completed_at), s = M(e?.created_at);
	if (a !== null) {
		let e = o === null ? t : o;
		return {
			taskId: n,
			start: (/* @__PURE__ */ new Date(a - D)).toISOString(),
			end: new Date(e + D).toISOString(),
			liveTail: i,
			creationAnchored: !1
		};
	}
	return s === null ? {
		taskId: n,
		start: new Date(t).toISOString(),
		end: new Date(t + O).toISOString(),
		liveTail: i,
		creationAnchored: !0
	} : {
		taskId: n,
		start: new Date(s).toISOString(),
		end: new Date(s + O).toISOString(),
		liveTail: i,
		creationAnchored: !0
	};
}
// explorer-page.jsx
var Ne = "log-explorer", Pe = "explorer", V = "/plugins/log-explorer", Fe = 3e5, Ie = 15e3, Le = 24, Re = 5, H = [
	"CRITICAL",
	"ERROR",
	"WARNING",
	"INFO",
	"DEBUG",
	"Other"
], ze = [
	"CRITICAL",
	"ERROR",
	"WARNING",
	"INFO",
	"DEBUG"
], U = [
	"ERROR",
	"WARNING",
	"INFO",
	"DEBUG"
], Be = [
	{
		value: "last_15m",
		ms: 9e5,
		key: "range.last_15m",
		fallback: "Last 15 minutes"
	},
	{
		value: "last_1h",
		ms: 36e5,
		key: "range.last_1h",
		fallback: "Last hour"
	},
	{
		value: "last_6h",
		ms: 216e5,
		key: "range.last_6h",
		fallback: "Last 6 hours"
	},
	{
		value: "last_24h",
		ms: 864e5,
		key: "range.last_24h",
		fallback: "Last 24 hours"
	},
	{
		value: "custom",
		ms: null,
		key: "range.custom",
		fallback: "Custom range"
	}
], Ve = "\n.logx-explorer {\n  --logx-level-debug: #94a3b8;\n  --logx-level-info: #64748b;\n  --logx-level-warning: #f59e0b;\n  --logx-level-error: #dc2626;\n  --logx-level-critical: #7f1d1d;\n  --logx-level-other: #cbd5e1;\n}\n.dark .logx-explorer {\n  --logx-level-debug: #64748b;\n  --logx-level-info: #94a3b8;\n  --logx-level-warning: #f59e0b;\n  --logx-level-error: #ef4444;\n  --logx-level-critical: #fca5a5;\n  --logx-level-other: #334155;\n}\n.logx-explorer .logx-row {\n  display: grid;\n  grid-template-columns: 96px 80px 112px 128px minmax(0, 1fr) 24px;\n  gap: 8px;\n  align-items: center;\n  width: 100%;\n  text-align: left;\n}\n.logx-explorer .logx-col-time { grid-column: 1; }\n.logx-explorer .logx-col-level { grid-column: 2; }\n.logx-explorer .logx-col-service { grid-column: 3; }\n.logx-explorer .logx-col-category { grid-column: 4; }\n.logx-explorer .logx-col-message { grid-column: 5; }\n.logx-explorer .logx-chevron { grid-column: 6; display: inline-flex; justify-content: flex-end; }\n@media (max-width: 767px) {\n  .logx-explorer .logx-row { grid-template-columns: 96px 80px minmax(0, 1fr) 24px; }\n  .logx-explorer .logx-col-service,\n  .logx-explorer .logx-col-category { display: none; }\n  .logx-explorer .logx-chevron { grid-column: 4; grid-row: 1; }\n  .logx-explorer .logx-col-message { grid-column: 1 / -1; grid-row: 2; }\n  .logx-explorer .logx-details { margin-left: 0; }\n}\n.logx-explorer .logx-details { margin-left: 96px; }\n.logx-explorer .logx-dl { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 4px 16px; }\n.logx-explorer .logx-dl dt { color: hsl(var(--muted-foreground)); }\n.logx-explorer .logx-rail { border-left-width: 2px; border-left-style: solid; border-left-color: transparent; }\n.logx-explorer .logx-rail-warning { border-left-color: #f59e0b; }\n.logx-explorer .logx-rail-error { border-left-color: #dc2626; }\n.logx-explorer .logx-rail-critical { border-left-color: #7f1d1d; }\n.dark .logx-explorer .logx-rail-error { border-left-color: #ef4444; }\n.dark .logx-explorer .logx-rail-critical { border-left-color: #fca5a5; }\n.logx-explorer .logx-tint-error { background-color: rgb(239 68 68 / 0.05); }\n.logx-explorer .logx-tint-critical { background-color: rgb(239 68 68 / 0.1); }\n.logx-explorer .logx-text-warning { color: #b45309; }\n.dark .logx-explorer .logx-text-warning { color: #fcd34d; }\n.logx-explorer .logx-text-error { color: #b91c1c; }\n.dark .logx-explorer .logx-text-error { color: #f87171; }\n.logx-explorer .logx-text-other { color: hsl(var(--muted-foreground)); font-style: italic; }\n.logx-explorer .logx-chevron-icon { flex: none; }\n@media (prefers-reduced-motion: no-preference) {\n  .logx-explorer .logx-chevron-icon { transition: transform 150ms ease; }\n}\n.logx-explorer .logx-chevron-open .logx-chevron-icon { transform: rotate(90deg); }\n.logx-explorer .logx-scroll { max-height: 60vh; min-height: 320px; overflow-y: auto; }\n.logx-explorer .logx-histogram { display: flex; align-items: flex-end; gap: 2px; height: 96px; }\n.logx-explorer .logx-bucket {\n  position: relative;\n  flex: 1 1 0;\n  min-width: 0;\n  height: 96px;\n  padding: 0;\n  border: 0;\n  background: none;\n  cursor: pointer;\n  display: flex;\n  flex-direction: column;\n  justify-content: flex-end;\n}\n.logx-explorer .logx-bucket:hover,\n.logx-explorer .logx-bucket:focus-visible { outline: none; box-shadow: 0 0 0 2px hsl(var(--ring)); border-radius: 2px; }\n.logx-explorer .logx-seg { width: 100%; border-top: 1px solid hsl(var(--background)); }\n.logx-explorer .logx-seg-critical { background-color: var(--logx-level-critical); }\n.logx-explorer .logx-seg-error { background-color: var(--logx-level-error); }\n.logx-explorer .logx-seg-warning { background-color: var(--logx-level-warning); }\n.logx-explorer .logx-seg-info { background-color: var(--logx-level-info); }\n.logx-explorer .logx-seg-debug { background-color: var(--logx-level-debug); }\n.logx-explorer .logx-seg-other { background-color: var(--logx-level-other); }\n.logx-explorer .logx-zero-tick { width: 100%; height: 1px; background-color: hsl(var(--border)); }\n.logx-explorer .logx-axis { display: flex; align-items: center; justify-content: space-between; height: 16px; }\n.logx-explorer .logx-axis-label { font-size: 12px; line-height: 16px; color: hsl(var(--muted-foreground)); font-variant-numeric: tabular-nums; }\n.logx-explorer .logx-legend-swatch { display: inline-block; width: 8px; height: 8px; border-radius: 2px; }\n.logx-explorer .logx-tooltip {\n  position: absolute;\n  bottom: calc(100% + 4px);\n  left: 50%;\n  transform: translateX(-50%);\n  z-index: 40;\n  min-width: 200px;\n  padding: 8px;\n  border: 1px solid hsl(var(--border));\n  border-radius: 6px;\n  background-color: hsl(var(--popover));\n  color: hsl(var(--popover-foreground));\n  box-shadow: 0 4px 12px rgb(0 0 0 / 0.15);\n  text-align: left;\n  font-size: 12px;\n  line-height: 16px;\n}\n.logx-explorer .logx-tooltip-left { left: 0; transform: none; }\n.logx-explorer .logx-tooltip-right { left: auto; right: 0; transform: none; }\n.logx-explorer .logx-strip-loading { height: 96px; border-radius: 6px; background-color: hsl(var(--muted) / 0.4); }\n.logx-explorer .logx-live-dot {\n  width: 8px;\n  height: 8px;\n  border-radius: 9999px;\n  border: 1px solid hsl(var(--muted-foreground));\n  flex: none;\n}\n.logx-explorer .logx-live-dot-on { background-color: hsl(var(--primary)); border-color: hsl(var(--primary)); }\n", W = Object.freeze({}), He = Object.freeze([]);
function Ue(e) {
	if (typeof e != "string") return "";
	let t = /T\d{2}:\d{2}:\d{2}\.(\d{1,9})/.exec(e);
	return t ? t[1].slice(0, 3) : "";
}
function We(e) {
	let t = String(e ?? "").toUpperCase();
	return t === "" ? "Other" : t;
}
function G(e) {
	return e === "WARNING" ? "logx-rail-warning" : e === "ERROR" ? "logx-rail-error" : e === "CRITICAL" ? "logx-rail-critical" : "";
}
function Ge(e) {
	return e === "ERROR" ? "logx-tint-error" : e === "CRITICAL" ? "logx-tint-critical" : "";
}
function K(e) {
	return e === "WARNING" ? "logx-text-warning" : e === "ERROR" || e === "CRITICAL" ? "logx-text-error" : "logx-text-other";
}
function q(e) {
	let t = String(e ?? "").toUpperCase();
	return ze.includes(t) ? t : "Other";
}
function J(e) {
	return String(e).padStart(2, "0");
}
function Ke(e) {
	let t = Date.parse(e);
	if (Number.isNaN(t)) return "";
	let n = new Date(t);
	return `${n.getFullYear()}-${J(n.getMonth() + 1)}-${J(n.getDate())}T${J(n.getHours())}:${J(n.getMinutes())}:${J(n.getSeconds())}`;
}
function qe(e) {
	if (typeof e != "string" || e === "" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(e)) return null;
	let t = Date.parse(e);
	return Number.isNaN(t) ? null : t;
}
function Je(e, t) {
	let n = Date.parse(e), r = Date.parse(t);
	if (Number.isNaN(n) || Number.isNaN(r)) return "custom";
	let i = r - n, a = Math.abs(Date.now() - r), o = Be.find((e) => e.ms === i);
	return o && a <= 12e4 ? o.value : "custom";
}
function Ye(e) {
	if (!Number.isFinite(e) || e <= 0) return "";
	let t = Math.round(e / 6e4), n = t >= 60 && t % 60 == 0 ? "hour" : "minute", r = n === "hour" ? t / 60 : t;
	try {
		return new Intl.NumberFormat(void 0, {
			style: "unit",
			unit: n,
			unitDisplay: "long"
		}).format(r);
	} catch {
		return `${r} ${n}`;
	}
}
function Xe(e, t) {
	let n = [...e ?? []].sort(), r = [...t ?? []].sort();
	return n.length === r.length && n.every((e, t) => e === r[t]);
}
function Ze(e) {
	return {
		preset: Je(e.start, e.end),
		from: Ke(e.start),
		to: Ke(e.end),
		text: e.text,
		request_id: e.request_id,
		task_id: e.task_id,
		service: e.service,
		level: e.level,
		category: e.category
	};
}
function Qe(e, t, n) {
	let r = t.start, i = t.end;
	if (e.preset === "custom") {
		let n = qe(e.from), a = qe(e.to);
		n !== null && (r = new Date(n).toISOString()), a !== null && (i = new Date(a).toISOString()), Date.parse(r) >= Date.parse(i) && (r = t.start, i = t.end);
	} else {
		let t = Be.find((t) => t.value === e.preset);
		t?.ms && (i = new Date(n).toISOString(), r = new Date(n - t.ms).toISOString());
	}
	return {
		service: e.service,
		level: e.level,
		category: e.category,
		text: e.text,
		request_id: e.request_id,
		task_id: e.task_id,
		start: r,
		end: i
	};
}
function $e(e, t) {
	return e.includes(t) ? e.filter((e) => e !== t) : [...e, t];
}
function et(e) {
	let t = {
		CRITICAL: 0,
		ERROR: 0,
		WARNING: 0,
		INFO: 0,
		DEBUG: 0,
		Other: 0
	}, n = 0;
	for (let [r, i] of Object.entries(e ?? W)) {
		let e = Number(i) || 0;
		t[q(r)] += e, n += e;
	}
	return {
		counts: t,
		total: n
	};
}
function tt(e) {
	if (e.length === 0) return [];
	let t = Math.min(Re, e.length), n = Math.max(1, Math.floor((e.length - 1) / Math.max(1, t - 1))), r = [];
	for (let i = 0; i < e.length && r.length < t; i += n) r.push(e[i]);
	return r;
}
function nt({ testId: e, icon: t, title: n, body: r, actionLabel: i, onAction: a }) {
	return /* @__PURE__ */ C("div", {
		className: "rounded-lg border bg-card px-6 py-8",
		"data-testid": e,
		role: "status",
		children: /* @__PURE__ */ w("div", {
			className: "flex max-w-xl items-start gap-2",
			children: [/* @__PURE__ */ C(_, {
				name: t,
				size: 20,
				className: "mt-0.5 shrink-0 text-muted-foreground"
			}), /* @__PURE__ */ w("div", {
				className: "space-y-1",
				children: [
					/* @__PURE__ */ C("h2", {
						className: "text-sm font-semibold text-foreground",
						children: n
					}),
					/* @__PURE__ */ C("p", {
						className: "text-sm text-muted-foreground",
						children: r
					}),
					i ? /* @__PURE__ */ C(d, {
						type: "button",
						variant: "outline",
						size: "sm",
						className: "mt-2 h-auto min-h-8 whitespace-normal",
						onClick: a,
						children: i
					}) : null
				]
			})]
		})
	});
}
function rt() {
	return /* @__PURE__ */ C(S, { children: [
		100,
		80,
		60
	].map((e) => /* @__PURE__ */ C("li", {
		className: "border-l-2 border-l-transparent px-2 py-1",
		children: /* @__PURE__ */ C("span", {
			className: "block h-4 rounded-md bg-muted/40",
			style: { width: `${e}%` }
		})
	}, e)) });
}
function it({ line: t, open: n, onToggleRow: r, onPivot: i, formatTime: a, formatDateTime: o, tp: s }) {
	let c = We(t.level), l = Ue(t.ts), u = a(t.ts), f = l ? `${o(t.ts)}.${l}` : o(t.ts), p = String(t.message ?? "").split("\n")[0], m = Object.entries(t.fields ?? {}).filter(([e]) => ![
		"request_id",
		"requestId",
		"task_id",
		"taskId",
		"logger",
		"Logger"
	].includes(e)), h = t.fields?.logger ?? t.fields?.Logger ?? "";
	return /* @__PURE__ */ w("li", {
		className: [
			"border-l-2",
			G(c),
			Ge(c)
		].filter(Boolean).join(" "),
		"data-testid": "log-explorer-line",
		"data-level": c,
		"data-line-id": t.id,
		children: [/* @__PURE__ */ w("button", {
			type: "button",
			"aria-expanded": n,
			className: "logx-row bg-transparent px-2 py-1",
			onClick: () => r(t.id),
			children: [
				/* @__PURE__ */ w("span", {
					className: "logx-col-time truncate font-mono text-xs tabular-nums text-muted-foreground",
					title: f,
					children: [u, l ? `.${l}` : ""]
				}),
				/* @__PURE__ */ C("span", {
					className: `logx-col-level truncate text-xs font-semibold ${K(c)} ${c === "CRITICAL" ? "underline decoration-2" : ""}`.trim(),
					children: c === "Other" ? s("level.other", "Other") : c
				}),
				/* @__PURE__ */ C("span", {
					className: "logx-col-service truncate font-mono text-xs text-foreground",
					title: t.service ?? "",
					children: t.service ?? ""
				}),
				/* @__PURE__ */ C("span", {
					className: "logx-col-category truncate font-mono text-xs text-muted-foreground",
					title: t.category ?? "",
					children: t.category ?? ""
				}),
				/* @__PURE__ */ C("span", {
					className: "logx-col-message truncate text-sm text-foreground",
					title: p,
					children: p
				}),
				/* @__PURE__ */ C("span", {
					className: `logx-chevron ${n ? "logx-chevron-open" : ""}`.trim(),
					children: /* @__PURE__ */ C(_, {
						name: "chevron-right",
						size: 14,
						className: "logx-chevron-icon text-muted-foreground"
					})
				}),
				/* @__PURE__ */ C("span", {
					className: "sr-only",
					children: n ? s("row.details_hide", "Hide details") : s("row.details_show", "Show details")
				})
			]
		}), n ? /* @__PURE__ */ w("div", {
			className: "logx-details mb-2 mt-1 rounded-md border bg-background p-2",
			"data-testid": "log-explorer-line-details",
			children: [/* @__PURE__ */ C("pre", {
				className: "whitespace-pre-wrap break-words font-mono text-xs text-foreground",
				children: t.message
			}), /* @__PURE__ */ w("dl", {
				className: "logx-dl mt-1 text-xs",
				children: [
					/* @__PURE__ */ C("dt", { children: s("details.time", "Time") }),
					/* @__PURE__ */ C("dd", {
						className: "font-mono tabular-nums text-foreground",
						children: f
					}),
					t.service ? /* @__PURE__ */ w(S, { children: [/* @__PURE__ */ C("dt", { children: s("details.service", "Service") }), /* @__PURE__ */ C("dd", {
						className: "break-all font-mono text-foreground",
						children: t.service
					})] }) : null,
					t.level ? /* @__PURE__ */ w(S, { children: [/* @__PURE__ */ C("dt", { children: s("details.level", "Level") }), /* @__PURE__ */ C("dd", {
						className: `font-mono ${K(c)}`,
						children: String(t.level).toUpperCase()
					})] }) : null,
					t.category ? /* @__PURE__ */ w(S, { children: [/* @__PURE__ */ C("dt", { children: s("details.category", "Category") }), /* @__PURE__ */ C("dd", {
						className: "break-all font-mono text-foreground",
						children: t.category
					})] }) : null,
					h ? /* @__PURE__ */ w(S, { children: [/* @__PURE__ */ C("dt", { children: s("details.logger", "Logger") }), /* @__PURE__ */ C("dd", {
						className: "break-all font-mono text-foreground",
						children: h
					})] }) : null,
					t.requestId ? /* @__PURE__ */ w(S, { children: [/* @__PURE__ */ C("dt", { children: s("field.request_id", "Request ID") }), /* @__PURE__ */ C("dd", { children: /* @__PURE__ */ C(d, {
						variant: "link",
						size: "sm",
						className: "h-auto px-0 font-mono",
						"data-testid": "log-explorer-pivot-request",
						"aria-label": s("pivot.request", "Show all lines for request {{id}}", { id: t.requestId }),
						onClick: () => i("request_id", t.requestId),
						children: t.requestId
					}) })] }) : null,
					t.taskId ? /* @__PURE__ */ w(S, { children: [/* @__PURE__ */ C("dt", { children: s("field.task_id", "Task ID") }), /* @__PURE__ */ C("dd", { children: /* @__PURE__ */ C(d, {
						variant: "link",
						size: "sm",
						className: "h-auto px-0 font-mono",
						"data-testid": "log-explorer-pivot-task",
						"aria-label": s("pivot.task", "Show all lines for task {{id}}", { id: t.taskId }),
						onClick: () => i("task_id", t.taskId),
						children: t.taskId
					}) })] }) : null,
					m.map(([t, n]) => /* @__PURE__ */ w(e, { children: [/* @__PURE__ */ C("dt", {
						className: "font-mono",
						children: t
					}), /* @__PURE__ */ C("dd", {
						className: "break-all font-mono text-foreground",
						children: String(n)
					})] }, t))
				]
			})]
		}) : null]
	});
}
function at({ entry: e, tp: t }) {
	let n = e.markerKind === "gap", r = n ? t("marker.gap", "Lines between {{start}} and {{end}} may be missing.", {
		start: e.start,
		end: e.end
	}) : t("marker.evicted", "{{count}} older lines were removed from view to keep live tail fast.", { count: e.count });
	return /* @__PURE__ */ w("li", {
		className: "mx-2 my-2 flex items-center gap-2 rounded-md border border-dashed px-2 py-2 text-sm text-muted-foreground",
		role: "note",
		"data-testid": n ? "log-explorer-gap" : "log-explorer-evicted",
		children: [/* @__PURE__ */ C(_, {
			name: "scissors-line-dashed",
			size: 14
		}), /* @__PURE__ */ C("span", { children: r })]
	});
}
function ot({ histogram: e, formatTime: t, tp: n, onBucketClick: r }) {
	let [s, c] = o(0), [l, u] = o(null), d = a([]), f = i(() => e.state === "ready" ? e.buckets : He, [e]), p = i(() => f.map((e) => et(e.counts)), [f]), m = i(() => p.reduce((e, t) => Math.max(e, t.total), 0), [p]), h = i(() => {
		let e = {
			CRITICAL: 0,
			ERROR: 0,
			WARNING: 0,
			INFO: 0,
			DEBUG: 0,
			Other: 0
		};
		for (let t of p) for (let n of H) e[q(n)] += t.counts[q(n)] ?? 0;
		return e;
	}, [p]), g = H.filter((e) => U.includes(e) || (h[q(e)] ?? 0) > 0), _ = (e) => {
		let t = Math.max(0, Math.min(f.length - 1, e));
		c(t), d.current[t]?.focus();
	};
	return /* @__PURE__ */ w("section", {
		"aria-labelledby": "logx-volume-heading",
		"data-testid": "log-explorer-histogram",
		children: [/* @__PURE__ */ w("div", {
			className: "mb-2 flex flex-wrap items-center gap-4",
			children: [/* @__PURE__ */ C("h2", {
				id: "logx-volume-heading",
				className: "text-base font-semibold text-foreground",
				children: n("volume.heading", "Log volume")
			}), /* @__PURE__ */ C("ul", {
				className: "flex flex-wrap items-center gap-4 text-xs text-muted-foreground",
				children: g.map((e) => /* @__PURE__ */ w("li", {
					className: "flex items-center gap-1",
					children: [
						/* @__PURE__ */ C("span", { className: `logx-legend-swatch logx-seg-${q(e).toLowerCase()}` }),
						/* @__PURE__ */ C("span", { children: e === "Other" ? n("level.other", "Other") : e }),
						/* @__PURE__ */ C("span", {
							className: "tabular-nums",
							children: new Intl.NumberFormat().format(h[q(e)] ?? 0)
						})
					]
				}, e))
			})]
		}), e.state === "loading" || e.state === "idle" ? /* @__PURE__ */ C("div", {
			className: "logx-strip-loading",
			"aria-busy": "true"
		}) : e.state === "error" ? /* @__PURE__ */ C("p", {
			className: "text-xs text-muted-foreground",
			children: n("volume.error", "Log volume could not be loaded.")
		}) : /* @__PURE__ */ w(S, { children: [/* @__PURE__ */ C("div", {
			className: "logx-histogram",
			children: f.map((e, i) => {
				let a = p[i]?.counts ?? W, o = p[i]?.total ?? 0, c = [...H].reverse(), h = H.map((e) => `${e} ${a[q(e)] ?? 0}`).join(", "), g = `${n("bucket.action", "Search {{start}} to {{end}}: {{count}} lines", {
					start: t(e.start),
					end: t(e.end),
					count: o
				})}. ${h}`;
				return /* @__PURE__ */ w("button", {
					type: "button",
					ref: (e) => {
						d.current[i] = e;
					},
					className: "logx-bucket",
					"data-testid": `log-explorer-bucket-${i}`,
					tabIndex: i === s ? 0 : -1,
					"aria-label": g,
					onKeyDown: (e) => {
						e.key === "ArrowRight" ? (e.preventDefault(), _(i + 1)) : e.key === "ArrowLeft" && (e.preventDefault(), _(i - 1));
					},
					onFocus: () => u(i),
					onBlur: () => u(null),
					onMouseEnter: () => u(i),
					onMouseLeave: () => u(null),
					onClick: () => r(e),
					children: [o > 0 && m > 0 ? c.map((e) => {
						let t = a[q(e)] ?? 0;
						if (t <= 0) return null;
						let n = Math.max(1, Math.round(t / m * 96));
						return /* @__PURE__ */ C("span", {
							className: `logx-seg logx-seg-${q(e).toLowerCase()}`,
							style: { height: `${n}px` }
						}, e);
					}) : /* @__PURE__ */ C("span", { className: "logx-zero-tick" }), l === i ? /* @__PURE__ */ w("span", {
						className: [
							"logx-tooltip",
							i >= f.length - 2 ? "logx-tooltip-right" : "",
							i === 0 ? "logx-tooltip-left" : ""
						].filter(Boolean).join(" "),
						"aria-hidden": "true",
						children: [/* @__PURE__ */ w("span", {
							className: "block text-foreground",
							children: [
								t(e.start),
								" – ",
								t(e.end)
							]
						}), H.map((e) => /* @__PURE__ */ w("span", {
							className: "block",
							children: [
								e === "Other" ? n("level.other", "Other") : e,
								" ",
								/* @__PURE__ */ C("span", {
									className: "tabular-nums",
									children: a[q(e)] ?? 0
								})
							]
						}, e))]
					}) : null]
				}, e.start);
			})
		}), /* @__PURE__ */ C("div", {
			className: "logx-axis",
			children: tt(f).map((e) => /* @__PURE__ */ C("span", {
				className: "logx-axis-label",
				children: t(e.start)
			}, e.start))
		})] })]
	});
}
function st() {
	let e = ie("system-logs", "read"), { t: x } = ce(Ne), { i18n: ue } = le(), de = _e(u, ue.resolvedLanguage || ue.language), fe = ae(), pe = oe(), me = se(), he = c(), T = s(), [Se, E] = l(), D = Se.toString(), O = i(() => Te(Se), [Se]), k = a(O);
	n(() => {
		k.current = O;
	}, [O]);
	let [A, j] = o("loading"), [Ce, we] = o(!1), [M, N] = o(null), [P, F] = o(() => Ze(O)), [L, R] = o({
		state: "idle",
		lines: [],
		limited: !1,
		olderCursor: null,
		newestCursor: null,
		clamped: null,
		rejected: !1,
		reason: ""
	}), [z, B] = o({
		state: "idle",
		buckets: []
	}), [Me, Re] = o({
		state: "loading",
		services: [],
		levels: [],
		categories: []
	}), [H, ze] = o(() => /* @__PURE__ */ new Set()), [U, W] = o(!1), [He, Ue] = o(null), [We, G] = o(0), [Ge, K] = o(!0), [q, J] = o(""), [qe, et] = o(!1), [tt, st] = o({
		service: !1,
		level: !1,
		category: !1
	}), [lt, ut] = o(0), Y = a(null), dt = a(L), X = a(null), ft = a(0), pt = a(!0), mt = a(0), ht = a(null), gt = a(0), _t = a(T.state?.liveTail === !0);
	n(() => {
		dt.current = L;
	}, [L]), n(() => {
		let e = re(Ne, Pe, Ve);
		return () => e.release();
	}, []);
	let vt = t(async () => {
		try {
			let { data: e } = await y.get(`${V}/status`);
			return {
				state: e?.state ?? "unreachable",
				grafana: !!e?.grafana
			};
		} catch {
			return {
				state: "unreachable",
				grafana: !1
			};
		}
	}, []), yt = t(async () => {
		j("loading");
		let { state: e, grafana: t } = await vt();
		we(t), j(e);
	}, [vt]);
	n(() => {
		yt();
	}, [yt]), n(() => {
		if (!Ae(A)) return;
		let e = !1, t = je({
			check: async () => {
				let { state: t, grafana: n } = await vt();
				return e ? !0 : !Ae(t) && (we(n), j(t), !0);
			},
			isVisible: () => typeof document > "u" || document.visibilityState !== "hidden"
		});
		t.start();
		let n = () => {
			(typeof document > "u" || document.visibilityState !== "hidden") && t.kick();
		};
		return typeof document < "u" && document.addEventListener("visibilitychange", n), () => {
			e = !0, typeof document < "u" && document.removeEventListener("visibilitychange", n), t.stop();
		};
	}, [A, vt]);
	let bt = t(async (e) => {
		let t = ft.current + 1;
		ft.current = t, R((e) => ({
			...e,
			state: e.lines.length > 0 ? "reloading" : "loading",
			rejected: !1,
			reason: ""
		}));
		try {
			let { data: n } = await y.get(`${V}/query`, {
				params: I(e, { limit: 500 }),
				paramsSerializer: b
			});
			if (ft.current !== t) return;
			let r = De(n?.lines ?? []);
			R({
				state: "ready",
				lines: r,
				limited: !!n?.limited,
				olderCursor: n?.olderCursor ?? null,
				newestCursor: n?.newestCursor ?? null,
				clamped: n?.clamped ?? null,
				rejected: !1,
				reason: ""
			}), ze(/* @__PURE__ */ new Set()), ut((e) => e + 1), J(x("results.summary", "{{count}} matching lines", { count: r.length }));
		} catch (e) {
			if (ft.current !== t) return;
			let n = e?.response?.status;
			R(n && n >= 400 && n < 500 ? (t) => ({
				...t,
				state: t.lines.length > 0 ? "ready" : "rejected",
				rejected: !0,
				reason: ne(e)
			}) : (e) => ({
				...e,
				state: "error",
				rejected: !1,
				reason: ""
			}));
		}
	}, [x]);
	n(() => {
		D === "" && A === "ok" && E(Ee(k.current), { replace: !0 });
	}, [
		D,
		A,
		E
	]), n(() => {
		W(!1);
	}, [D]), n(() => {
		_t.current && O.task_id && (_t.current = !1, W(!0), he(`${T.pathname}${T.search}`, {
			replace: !0,
			state: null
		}));
	}, [
		O.task_id,
		D,
		T.pathname,
		T.search,
		he
	]), n(() => {
		A === "ok" && bt(k.current);
	}, [
		D,
		A,
		bt
	]), n(() => {
		F(Ze(k.current));
	}, [D]);
	let xt = t(async (e) => {
		B((e) => ({
			state: e.buckets.length > 0 ? "refreshing" : "loading",
			buckets: e.buckets
		}));
		try {
			let { data: t } = await y.get(`${V}/histogram`, {
				params: I(e, {}),
				paramsSerializer: b
			});
			gt.current = Date.now(), B({
				state: "ready",
				buckets: t?.buckets ?? []
			});
		} catch {
			B((e) => ({
				state: e.buckets.length > 0 ? "ready" : "error",
				buckets: e.buckets
			}));
		}
	}, []);
	n(() => {
		A === "ok" && xt(k.current);
	}, [
		D,
		A,
		xt
	]), n(() => {
		if (A !== "ok") return;
		let e = !1;
		Re((e) => ({
			...e,
			state: "loading"
		}));
		let t = k.current;
		return y.get(`${V}/services`, {
			params: I(t, {}),
			paramsSerializer: b
		}).then(({ data: t }) => {
			e || Re({
				state: "ready",
				services: t?.services ?? [],
				levels: t?.levels ?? [],
				categories: t?.categories ?? []
			});
		}).catch(() => {
			e || Re((e) => ({
				...e,
				state: "error"
			}));
		}), () => {
			e = !0;
		};
	}, [D, A]), n(() => {
		if (A !== "ok" || !Ce) {
			N(null);
			return;
		}
		let e = !1;
		return y.get(`${V}/grafana-link`, {
			params: I(k.current, {}),
			paramsSerializer: b
		}).then(({ data: t }) => {
			e || N(t?.url ?? null);
		}).catch(() => {
			e || N(null);
		}), () => {
			e = !0;
		};
	}, [
		D,
		A,
		Ce
	]);
	let St = t(async ({ cursor: e }) => {
		let t = k.current, { data: n } = await y.get(`${V}/query`, {
			params: I(t, {
				after: e,
				limit: 500
			}),
			paramsSerializer: b
		});
		return Date.now() - gt.current >= Ie && xt(t), {
			lines: n?.lines ?? [],
			newestCursor: n?.newestCursor ?? null,
			limited: !!n?.limited,
			gap: n?.gap ?? null
		};
	}, [xt]), Ct = t(() => {
		X.current?.stop(), X.current = null, Ue(null);
	}, []);
	n(() => {
		if (!U) {
			Ct();
			return;
		}
		let e = ke({
			poll: St,
			interval: ve,
			backoff: ye,
			maxBackoff: be,
			cap: xe
		});
		X.current = e;
		let t = e.subscribe(Ue), n = dt.current;
		return e.start({
			cursor: n.newestCursor,
			lines: n.lines
		}), () => {
			t(), e.stop(), X.current === e && (X.current = null), Ue(null);
		};
	}, [
		U,
		St,
		Ct
	]);
	let wt = Date.parse(O.end), Tt = Number.isFinite(wt) && Date.now() - wt <= Fe, Z = U ? He : null, Q = Z ? Z.lines : L.lines, Et = Q.length, Dt = a(Et);
	n(() => {
		Dt.current = Et;
	}, [Et]), n(() => {
		if (!Z) return;
		if (pt.current) {
			mt.current = Z.lines.length, G(0);
			let e = Y.current;
			e && (e.scrollTop = e.scrollHeight);
			return;
		}
		let e = Math.max(0, Z.lines.length - mt.current);
		G(e), e > 0 && J(x("live.new_lines", "{{count}} new lines", { count: e }));
	}, [Z, x]), n(() => {
		let e = Y.current;
		e && (e.scrollTop = e.scrollHeight), pt.current = !0, K(!0);
	}, [lt]), r(() => {
		let e = ht.current;
		if (!e) return;
		ht.current = null;
		let t = Y.current;
		if (!t) return;
		let n = t.querySelector(`[data-line-id="${e.id}"]`);
		n && (t.scrollTop = n.offsetTop - e.delta);
	}, [Et]);
	let Ot = t(() => {
		let e = Y.current;
		if (!e) return;
		let t = e.scrollHeight - e.scrollTop - e.clientHeight <= Le;
		pt.current = t, K(t), t && (mt.current = Dt.current, G(0));
	}, []), kt = t(() => {
		let e = Y.current;
		e && (e.scrollTop = e.scrollHeight), pt.current = !0, K(!0), mt.current = Dt.current, G(0);
	}, []), $ = t((e) => {
		E(Ee(e));
	}, [E]), At = t((e, t) => {
		let n = k.current;
		$({
			...n,
			service: [],
			level: [],
			category: [],
			text: "",
			request_id: e === "request_id" ? t : "",
			task_id: e === "task_id" ? t : ""
		});
	}, [$]), jt = t((e) => {
		ze((t) => {
			let n = new Set(t);
			return n.has(e) ? n.delete(e) : n.add(e), n;
		});
	}, []), Mt = t(() => {
		let e = k.current;
		$({
			...e,
			service: [],
			level: [],
			category: [],
			text: "",
			request_id: "",
			task_id: ""
		});
	}, [$]), Nt = t((e) => {
		$({
			...k.current,
			start: e.start,
			end: e.end
		});
	}, [$]), Pt = t(async () => {
		let e = Y.current, t = X.current?.getSnapshot().lines ?? dt.current.lines;
		if (t.length === 0) return;
		let n = t[0]?.tsNs;
		if (n) {
			if (e) {
				let t = null;
				for (let n of e.querySelectorAll("[data-line-id]")) if (n.offsetTop + n.offsetHeight > e.scrollTop + 1) {
					t = {
						id: n.getAttribute("data-line-id"),
						delta: n.offsetTop - e.scrollTop
					};
					break;
				}
				ht.current = t;
			}
			et(!0);
			try {
				let { data: e } = await y.get(`${V}/query`, {
					params: I(k.current, {
						before: n,
						limit: 500
					}),
					paramsSerializer: b
				}), r = De([...De(e?.lines ?? []), ...t]), i = X.current;
				if (i) {
					let e = i.getSnapshot().cursor;
					i.stop(), i.start({
						cursor: e,
						lines: r
					});
				}
				R((t) => ({
					...t,
					lines: i ? t.lines : r,
					olderCursor: e?.olderCursor ?? null,
					limited: !!e?.limited
				}));
			} catch {
				ht.current = null;
			} finally {
				et(!1);
			}
		}
	}, []), Ft = Je(O.start, O.end), It = P.preset !== Ft || P.text !== O.text || P.request_id !== O.request_id || P.task_id !== O.task_id || !Xe(P.service, O.service) || !Xe(P.level, O.level) || !Xe(P.category, O.category) || P.preset === "custom" && (P.from !== Ke(O.start) || P.to !== Ke(O.end)), Lt = t((e) => {
		e.preventDefault(), $(Qe(P, k.current, Date.now()));
	}, [$, P]), Rt = (e) => {
		let t = P[e], n = {
			service: {
				all: ["filter.services_all", "Services: All"],
				one: ["filter.services_one", "Services: {{value}}"],
				many: ["filter.services_selected", "Services: {{count}} selected"]
			},
			level: {
				all: ["filter.levels_all", "Levels: All"],
				one: ["filter.levels_one", "Levels: {{value}}"],
				many: ["filter.levels_selected", "Levels: {{count}} selected"]
			},
			category: {
				all: ["filter.categories_all", "Categories: All"],
				one: ["filter.categories_one", "Categories: {{value}}"],
				many: ["filter.categories_selected", "Categories: {{count}} selected"]
			}
		};
		return t.length === 0 ? x(n[e].all[0], n[e].all[1]) : t.length === 1 ? x(n[e].one[0], n[e].one[1], { value: t[0] }) : x(n[e].many[0], n[e].many[1], { count: t.length });
	}, zt = (e, t) => {
		let n = P[e], r = Me[{
			service: "services",
			level: "levels",
			category: "categories"
		}[e]] ?? [], i = Me.state === "loading";
		return /* @__PURE__ */ C(p, {
			open: tt[e],
			onOpenChange: (t) => st((n) => ({
				...n,
				[e]: t
			})),
			trigger: /* @__PURE__ */ C(d, {
				type: "button",
				variant: "outline",
				size: "md",
				className: "h-auto min-h-9 w-full justify-start whitespace-normal",
				"data-testid": t,
				"aria-label": Rt(e),
				disabled: i,
				children: i ? /* @__PURE__ */ w("span", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ C(_, {
						name: "loader-circle",
						size: 14,
						className: "text-muted-foreground"
					}), Rt(e)]
				}) : Rt(e)
			}),
			children: /* @__PURE__ */ w("div", {
				className: "max-h-64 min-w-56 overflow-y-auto p-2",
				children: [
					/* @__PURE__ */ C(m, {
						type: "button",
						onClick: () => F((t) => ({
							...t,
							[e]: []
						})),
						children: x("filter.all", "All")
					}),
					r.map((t) => /* @__PURE__ */ C("div", {
						className: "px-2 py-1",
						children: /* @__PURE__ */ C(f, {
							id: `logx-filter-${e}-${t}`,
							label: t,
							checked: n.includes(t),
							onChange: () => F((n) => ({
								...n,
								[e]: $e(n[e], t)
							}))
						})
					}, t)),
					n.filter((e) => !r.includes(e)).map((t) => /* @__PURE__ */ C("div", {
						className: "px-2 py-1",
						children: /* @__PURE__ */ C(f, {
							id: `logx-filter-${e}-stale-${t}`,
							label: /* @__PURE__ */ C("span", {
								className: "text-muted-foreground",
								children: t
							}),
							checked: !0,
							onChange: () => F((n) => ({
								...n,
								[e]: $e(n[e], t)
							}))
						})
					}, t))
				]
			})
		}, e);
	}, Bt = i(() => {
		let e = [];
		if (Z) {
			Z.evicted > 0 && e.push({
				id: "evicted",
				kind: "evicted",
				at: 0,
				count: Z.evicted
			});
			for (let t of Z.markers ?? []) {
				let n = Date.parse(t.end), r = Q.length;
				if (Number.isFinite(n)) {
					let e = Q.findIndex((e) => Number(e.tsNs) >= n);
					r = e === -1 ? Q.length : e;
				}
				e.push({
					...t,
					at: r
				});
			}
		}
		return e;
	}, [Z, Q]), Vt = i(() => new Date(O.start).toDateString() !== new Date(O.end).toDateString(), [O.start, O.end]), Ht = i(() => ge(de), [de]), Ut = i(() => {
		let e = Oe(Q, Bt);
		if (!Vt) return e;
		let t = [], n = null;
		for (let r of e) {
			if (r.markerKind) {
				t.push(r);
				continue;
			}
			let e = new Date(r.ts).toDateString();
			e !== n && (n = e, t.push({
				id: `day:${e}`,
				dayDivider: Ht.format(new Date(r.ts))
			})), t.push(r);
		}
		return t;
	}, [
		Q,
		Bt,
		Vt,
		Ht
	]), Wt = i(() => z.state === "ready" ? z.buckets.reduce((e, t) => {
		for (let n of Object.values(t.counts ?? {})) e += Number(n) || 0;
		return e;
	}, 0) : null, [z]);
	if (!e) return null;
	let Gt = A === "not_configured" || A === "external_only" || Ae(A) && L.lines.length === 0, Kt = Z?.interrupted === !0 || Ae(A) && L.lines.length > 0, qt = L.clamped ? Ye(Date.parse(L.clamped.end) - Date.parse(L.clamped.start)) : "", Jt = O.task_id ? ct(x, O) : null, Yt = Wt === null ? x("results.summary", "{{count}} matching lines", { count: L.lines.length }) : x("results.summary_limited", "Newest {{shown}} of {{total}} matching lines", {
		shown: L.lines.length,
		total: Wt
	}), Xt = L.limited ? Yt : x("results.summary", "{{count}} matching lines", { count: L.lines.length }), Zt = L.state === "idle" || L.state === "loading", Qt = (e) => e.dayDivider ? /* @__PURE__ */ C("li", {
		className: "px-4 py-1 text-xs text-muted-foreground",
		children: e.dayDivider
	}, e.id) : e.markerKind ? /* @__PURE__ */ C(at, {
		entry: e,
		tp: x
	}, e.id) : /* @__PURE__ */ C(it, {
		line: e,
		open: H.has(e.id),
		onToggleRow: jt,
		onPivot: At,
		formatTime: me,
		formatDateTime: pe,
		tp: x
	}, e.id);
	return /* @__PURE__ */ w("div", {
		className: "logx-explorer space-y-6",
		"data-testid": "log-explorer",
		children: [/* @__PURE__ */ C(ee, {
			title: x("page.title", "System logs"),
			description: x("page.description", "Search and follow log lines from every service of this installation."),
			icon: "scroll-text",
			children: M ? /* @__PURE__ */ C(d, {
				asChild: !0,
				variant: "outline",
				size: "md",
				className: "h-auto min-h-9 whitespace-normal",
				children: /* @__PURE__ */ w("a", {
					href: M,
					target: "_blank",
					rel: "noopener noreferrer",
					"data-testid": "log-explorer-grafana",
					title: x("grafana.hint", "Opens in a new tab. Grafana uses its own sign-in."),
					children: [/* @__PURE__ */ C(_, {
						name: "external-link",
						size: 16
					}), x("grafana.link", "Open in Grafana Explore")]
				})
			}) : null
		}), Gt ? A === "not_configured" ? /* @__PURE__ */ C(nt, {
			testId: "log-explorer-state-not-configured",
			icon: "settings-2",
			title: x("state.not_configured.title", "Log search is not set up"),
			body: x("state.not_configured.body", "This installation has no log store connected for searching. Ask an administrator to configure the Loki connection of the log-explorer plugin.")
		}) : A === "external_only" ? /* @__PURE__ */ C(nt, {
			testId: "log-explorer-state-external",
			icon: "cloud-off",
			title: x("state.external.title", "Logs go to an external system"),
			body: x("state.external.body", "This installation sends its logs only to an external log platform, so they cannot be searched here. Use your organization’s log tool to view them.")
		}) : A === "starting" ? /* @__PURE__ */ C(nt, {
			testId: "log-explorer-state-starting",
			icon: "hourglass",
			title: x("state.starting.title", "Log store is starting"),
			body: x("state.starting.body", "The log store answers but is not ready yet. After a restart this usually takes less than a minute. This page checks again on its own."),
			actionLabel: x("state.unreachable.action", "Try again"),
			onAction: () => {
				yt();
			}
		}) : /* @__PURE__ */ C(nt, {
			testId: "log-explorer-state-unreachable",
			icon: "unplug",
			title: x("state.unreachable.title", "Log store not reachable"),
			body: x("state.unreachable.body", "The log store did not respond, so no lines can be shown. Try again in a moment. If it keeps failing, ask an administrator to check the Loki service."),
			actionLabel: x("state.unreachable.action", "Try again"),
			onAction: () => {
				yt();
			}
		}) : /* @__PURE__ */ w(S, { children: [
			/* @__PURE__ */ w("form", {
				role: "search",
				"data-testid": "log-explorer-filter",
				className: "space-y-4 rounded-lg border bg-card p-4",
				onSubmit: Lt,
				children: [
					/* @__PURE__ */ w("div", {
						className: "flex flex-wrap items-end gap-2",
						children: [
							/* @__PURE__ */ C(g, {
								id: "logx-range",
								label: x("field.range", "Time range"),
								children: /* @__PURE__ */ C(te, {
									id: "logx-range",
									"data-testid": "log-explorer-range",
									value: P.preset,
									onChange: (e) => F((t) => ({
										...t,
										preset: e.target.value
									})),
									options: Be.map((e) => ({
										value: e.value,
										label: x(e.key, e.fallback)
									}))
								})
							}),
							P.preset === "custom" ? /* @__PURE__ */ w(S, { children: [/* @__PURE__ */ C(g, {
								id: "logx-from",
								label: x("field.from", "From"),
								children: /* @__PURE__ */ C(v, {
									id: "logx-from",
									type: "datetime-local",
									step: "1",
									value: P.from,
									onChange: (e) => F((t) => ({
										...t,
										from: e.target.value
									}))
								})
							}), /* @__PURE__ */ C(g, {
								id: "logx-to",
								label: x("field.to", "To"),
								children: /* @__PURE__ */ C(v, {
									id: "logx-to",
									type: "datetime-local",
									step: "1",
									value: P.to,
									onChange: (e) => F((t) => ({
										...t,
										to: e.target.value
									}))
								})
							})] }) : null,
							/* @__PURE__ */ C("div", {
								className: "min-w-56 flex-1",
								children: /* @__PURE__ */ C(g, {
									id: "logx-text",
									label: x("field.text_label", "Message contains"),
									children: /* @__PURE__ */ C(v, {
										id: "logx-text",
										"data-testid": "log-explorer-text",
										value: P.text,
										placeholder: x("field.text_placeholder", "Exact text, not case-sensitive"),
										onChange: (e) => F((t) => ({
											...t,
											text: e.target.value
										}))
									})
								})
							}),
							/* @__PURE__ */ C(d, {
								type: "submit",
								variant: "primary",
								size: "md",
								leftIcon: "search",
								"data-testid": "log-explorer-search",
								children: x("action.search", "Search")
							})
						]
					}),
					/* @__PURE__ */ w("div", {
						className: "flex flex-wrap items-end gap-2",
						children: [
							zt("service", "log-explorer-service-menu"),
							zt("level", "log-explorer-level-menu"),
							zt("category", "log-explorer-category-menu"),
							/* @__PURE__ */ C(g, {
								id: "logx-request-id",
								label: x("field.request_id", "Request ID"),
								children: /* @__PURE__ */ C(v, {
									id: "logx-request-id",
									"data-testid": "log-explorer-request-id",
									className: "w-40 font-mono",
									value: P.request_id,
									onChange: (e) => F((t) => ({
										...t,
										request_id: e.target.value
									}))
								})
							}),
							/* @__PURE__ */ C(g, {
								id: "logx-task-id",
								label: x("field.task_id", "Task ID"),
								children: /* @__PURE__ */ C(v, {
									id: "logx-task-id",
									"data-testid": "log-explorer-task-id",
									className: "w-40 font-mono",
									value: P.task_id,
									onChange: (e) => F((t) => ({
										...t,
										task_id: e.target.value
									}))
								})
							})
						]
					}),
					It ? /* @__PURE__ */ C("p", {
						className: "text-xs text-muted-foreground",
						children: x("draft.hint", "Changes apply when you search.")
					}) : null,
					L.rejected ? /* @__PURE__ */ C("p", {
						role: "alert",
						className: "text-sm text-red-700",
						children: x("error.search_rejected", "The search could not be run: {{reason}} Fix the filter and search again.", { reason: L.reason })
					}) : null,
					qt || Jt ? /* @__PURE__ */ w("div", {
						className: "space-y-1",
						role: "status",
						children: [qt ? /* @__PURE__ */ C("p", {
							className: "text-xs text-muted-foreground",
							children: x("notice.range_shortened", "The time range was shortened to {{duration}}, the maximum for one search.", { duration: qt })
						}) : null, Jt ? /* @__PURE__ */ C("p", {
							className: "text-xs text-muted-foreground",
							children: Jt
						}) : null]
					}) : null
				]
			}),
			/* @__PURE__ */ C(ot, {
				histogram: z,
				formatTime: me,
				tp: x,
				onBucketClick: Nt
			}),
			/* @__PURE__ */ w("section", {
				className: "rounded-lg border",
				"aria-labelledby": "logx-lines-heading",
				children: [
					/* @__PURE__ */ C("h2", {
						id: "logx-lines-heading",
						className: "sr-only",
						children: x("results.heading", "Log lines")
					}),
					/* @__PURE__ */ w("div", {
						className: "flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2",
						children: [/* @__PURE__ */ C("p", {
							className: "text-sm text-foreground",
							"data-testid": "log-explorer-summary",
							children: Xt
						}), /* @__PURE__ */ w("div", {
							className: "flex flex-col items-end",
							children: [/* @__PURE__ */ w(d, {
								type: "button",
								variant: "outline",
								size: "md",
								"aria-pressed": U,
								disabled: !Tt,
								"aria-describedby": Tt ? void 0 : "logx-live-hint",
								"data-testid": "log-explorer-live",
								className: "h-auto min-h-9 whitespace-normal",
								onClick: () => W((e) => !e),
								children: [/* @__PURE__ */ C("span", { className: `logx-live-dot ${U && !Z?.interrupted ? "logx-live-dot-on" : ""}`.trim() }), x("live.toggle", "Follow live")]
							}), Tt ? null : /* @__PURE__ */ C("p", {
								id: "logx-live-hint",
								className: "mt-1 max-w-72 text-xs text-muted-foreground",
								children: x("live.unavailable", "Live tail needs a time range that ends now. Choose a \"Last …\" range and search.")
							})]
						})]
					}),
					Kt ? /* @__PURE__ */ w("div", {
						role: "status",
						"data-testid": "log-explorer-connection",
						className: "flex items-center gap-2 border-b border-amber-500 px-4 py-2 text-xs text-amber-700",
						children: [/* @__PURE__ */ C(_, {
							name: "circle-alert",
							size: 14
						}), /* @__PURE__ */ C("span", { children: x("connection.interrupted", "Connection interrupted. Loaded lines stay visible; retrying automatically.") })]
					}) : null,
					/* @__PURE__ */ w("div", {
						className: "relative",
						children: [/* @__PURE__ */ w("div", {
							ref: Y,
							tabIndex: 0,
							role: "region",
							"aria-label": x("results.heading", "Log lines"),
							"aria-busy": Zt ? "true" : void 0,
							"data-testid": "log-explorer-scroll",
							className: "logx-scroll bg-muted/20",
							onScroll: Ot,
							children: [Zt ? /* @__PURE__ */ C("ul", { children: /* @__PURE__ */ C(rt, {}) }) : L.state === "error" ? /* @__PURE__ */ w("div", {
								className: "px-4 py-8 text-center",
								children: [/* @__PURE__ */ C("p", {
									role: "alert",
									className: "text-sm text-foreground",
									children: x("error.list_load_failed", "Log lines could not be loaded. Try again.")
								}), /* @__PURE__ */ C(d, {
									type: "button",
									variant: "outline",
									size: "sm",
									className: "mt-2 h-auto min-h-8 whitespace-normal",
									onClick: () => {
										bt(k.current);
									},
									children: x("state.unreachable.action", "Try again")
								})]
							}) : L.lines.length === 0 && L.state === "ready" ? /* @__PURE__ */ C("div", {
								className: "p-4",
								children: /* @__PURE__ */ C(h, {
									variant: "no-results",
									"data-testid": "log-explorer-empty",
									title: x("empty.title", "No matching log lines"),
									description: x("empty.body", "Nothing was logged for these filters between {{start}} and {{end}}. Widen the time range or remove filters.", {
										start: fe(O.start),
										end: fe(O.end)
									}),
									buttonLabel: x("empty.action", "Remove filters"),
									onButtonClick: Mt
								})
							}) : L.state === "reloading" ? /* @__PURE__ */ w(S, { children: [/* @__PURE__ */ C("ul", { children: /* @__PURE__ */ C(rt, {}) }), /* @__PURE__ */ C("ul", {
								className: "opacity-60",
								children: Ut.map((e) => Qt(e))
							})] }) : /* @__PURE__ */ C("ul", { children: Ut.map((e) => Qt(e)) }), L.limited && L.olderCursor && L.lines.length > 0 ? /* @__PURE__ */ C("div", {
								className: "px-2 py-2",
								children: /* @__PURE__ */ C(d, {
									type: "button",
									variant: "outline",
									size: "sm",
									loading: qe,
									"data-testid": "log-explorer-load-older",
									className: "h-auto min-h-8 whitespace-normal",
									onClick: () => {
										Pt();
									},
									children: x("action.load_older", "Load older lines")
								})
							}) : null]
						}), !Ge && We > 0 ? /* @__PURE__ */ C(d, {
							type: "button",
							variant: "primary",
							size: "sm",
							leftIcon: "arrow-down-to-line",
							"data-testid": "log-explorer-new-lines",
							className: "absolute bottom-4 right-4 h-auto min-h-8 whitespace-normal shadow-lg",
							onClick: kt,
							children: x("live.new_lines", "{{count}} new lines", { count: We })
						}) : null]
					})
				]
			}),
			/* @__PURE__ */ C("p", {
				className: "sr-only",
				"aria-live": "polite",
				children: q
			}),
			null
		] })]
	});
}
function ct(e, t) {
	let n = t.task_id;
	if (!n) return null;
	let r = Date.parse(t.start), i = Date.parse(t.end);
	return !Number.isFinite(r) || !Number.isFinite(i) ? null : i - r === 9e5 ? e("notice.task_window_fallback", "This task has no recorded run times. Showing the period after its creation.") : e("notice.task_window", "Showing the run of task {{id}} with {{margin}} before and after.", {
		id: n,
		margin: Ye(D)
	});
}
// task-log-action.jsx
var lt = "log-explorer", ut = "/plugins/log-explorer/explorer";
function Y({ task: e }) {
	let { t } = ce(lt), n = c(), r = e?.id ?? null, { data: i, isLoading: a } = x(r);
	return /* @__PURE__ */ C(d, {
		type: "button",
		variant: "outline",
		size: "md",
		leftIcon: "scroll-text",
		loading: a,
		disabled: a,
		className: "h-auto min-h-9 whitespace-normal",
		"data-testid": "log-explorer-task-action",
		onClick: () => {
			let e = Date.now(), t = i ? Me(i, e) : null, a = Ee({
				service: [],
				level: [],
				category: [],
				text: "",
				request_id: "",
				task_id: t?.taskId ?? r ?? "",
				start: t?.start ?? (/* @__PURE__ */ new Date(e - 9e5)).toISOString(),
				end: t?.end ?? new Date(e).toISOString()
			}).toString();
			n(`${ut}?${a}`, { state: t?.liveTail ? { liveTail: !0 } : null });
		},
		children: t("task.action", "Open system logs")
	});
}
// index.jsx
var dt = {
	translations: {
		en: ue,
		de,
		es: fe,
		fr: pe,
		pt: me
	},
	pages: [{
		id: "log-explorer-page",
		path: "explorer",
		component: st
	}],
	navItems: [{
		id: "log-explorer-nav",
		label: "System logs",
		labelKey: "nav.label",
		path: "/plugins/log-explorer/explorer",
		icon: "scroll-text",
		group: "Administration",
		permission: "system-logs:read"
	}],
	taskDetailActions: [{
		id: "log-explorer-task-action",
		label: "Open system logs",
		labelKey: "task.action",
		permission: "system-logs:read",
		component: Y
	}]
};
export { dt as default };
