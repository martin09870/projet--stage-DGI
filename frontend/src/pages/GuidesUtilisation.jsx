import Headers from "./Headers";
import Navbar from "../components/Navbar";
import entete from "../assets/entete.png"

export default function Aides() {
	return (
		<div className="body">

		 <Headers /> 
		 <Navbar/>

		<header className="guide">
			<h1>Guide d’utilisation</h1>
			<h2>Application de Gestion des Stagiaires</h2>
			<p>Direction Générale des Impôts (DGI Madagascar)</p>
		</header>

		<main className="main">
			<section id="introduction">
				<h3>1. Introduction</h3>
				<p>Ce guide d’utilisation a pour objectif d’accompagner les utilisateurs dans la prise en main de l’application Gestion des Candidatures des Stagiaires, développée dans le cadre d’un projet de stage à la Direction Générale des Impôts (DGI Madagascar).</p>
				<p>L’application permet de centraliser, organiser et suivre efficacement les candidatures de stages, de gérer les comptes administrateurs ainsi que les groupes de stagiaires.</p>
			</section>

			<section id="presentation">
				<h3>2. Présentation générale de l’application</h3>
				<p>L’application est une plateforme web sécurisée destinée aux administrateurs de la DGI. Elle offre les fonctionnalités principales suivantes :</p>
				<ul>
					<li>Gestion des candidatures de stagiaires</li>
					<li>Suivi du statut des candidatures</li>
					<li>Recherche et tri des candidats</li>
					<li>Exportation des données (PDF, Excel)</li>
					<li>Gestion des comptes administrateurs</li>
					<li>Gestion des groupes de stagiaires</li>
					<li>Sécurisation des accès (authentification)</li>
				</ul>
			</section>

			<section id="acces">
				<h3>3. Accès à l’application</h3>
				<h4>3.1 Connexion</h4>
				<ol>
					<li>Ouvrir un navigateur web.</li>
					<li>Accéder à l’URL de l’application.</li>
					<li>Cliquez sur le  boutton <strong>Administrateur</strong></li>
					<li>Saisir l’adresse e-mail et le mot de passe administrateur.</li>
					<li>Cliquer sur <strong>Se connecter</strong>.</li>
				</ol>
				<p class="warning">⚠️ L’accès est strictement réservé aux utilisateurs autorisés.</p>


				<h4>3.2 Mot de passe oublier</h4>
				<p>Si vous oubliez votre mot de passe , veuillez suivre ces etapes :</p>
				<ol>
					<li>Cliquer sur <strong>Mot de passe oublié ?</strong></li>
					<li>Entrez votre email lier à votre compte administrateur et apuiez sur <strong>Envoyer le code</strong></li>
					<li>Une code à 6 chiffres a été envoyer à votre compte email </li>
					<li>Entrez ce code dans le champs <strong>Code à 6 chiffres</strong></li>
					<li>créez un nouveau mot de passe dans le champs <strong>Nouveau mot de passe</strong></li>
					<li>Ecrie le nouveau mot de passe dans le champs <strong>Confirmer le nouveau mot de passe</strong></li>
					<li>Cliquez sur le boutton <strong>Réinitialiser</strong></li>
					<li>Vous serais rédiriger dans la page de connextion</li>
				</ol>

				<h4>3.3 Déconnexion</h4>
				<p>Pour se déconnecter :</p>
				<p>Cliquer sur le bouton <strong>Se déconnecter</strong> situé en haut de l’interface.</p>

			</section>

			<section id="tableau-bord">
				<h3>4. Tableau de bord de l'application</h3>
				<h4>4.1 Navigation</h4>
				<h5>4.1.1 Les boutons d'entète</h5>
				<img src={entete} alt="photo de l entete"  />
				<ol>
					<li>Bouton du retour</li>
					<li>Pour voir la liste des candidatures</li>
					<li>Pour voir la liste des groupes</li>
					<li>Pour se déconnecter</li>
					<li>Pour voir les paramètres</li>
				</ol>
				
				<h5>4.1.2 Les boutons du milieu</h5>
				<p>Dans la liste des candidatures apuier sur un candidat pour voir ces détails.</p>
				<p>De même pour chaque groupe.</p>

				<h5>4.1.3 Les boutons du piez</h5>
				<p>Il y a deux boutons <strong>précédent</strong> et <strong>Suivant</strong></p>
				<p>Un indicateur de page permet de visualiser la position actuelle dans la liste.</p>


				
				<h4>4.1 Liste des candidatures</h4>
				<p>Après connexion, l’utilisateur accède à la page <strong>Liste des candidatures</strong>. Cette page affiche un tableau contenant les informations suivantes :</p>
				<ul>
					<li>Rang</li>
					<li>Statut de la candidature (Accepté, En attente, Refusé)</li>
					<li>Nom</li>
					<li>Prénom</li>
					<li>Niveau d’étude</li>
					<li>Université</li>
					<li>Filière</li>
				</ul>

				<h4>4.2 Filtrage et recherche</h4>
				<p>L’application met à disposition plusieurs outils de filtrage :</p>
				<ul>
					<li>Filtrer par statut : Tous, Accepté, En attente, etc.</li>
					<li>Trier par : ordre par défaut ou autres critères</li>
					<li>Recherche : par nom, prénom, e-mail, université ou filière</li>
				</ul>

				
			</section>

			<section id="exportation">
				<h3>5. Exportation des données</h3>
				<p>L’application permet d’exporter la liste des candidatures :</p>
				<ul>
					<li><strong>Télécharger en PDF</strong> : pour l’archivage ou l’impression</li>
					<li><strong>Télécharger en Excel</strong> : pour un traitement ou une analyse externe</li>
				</ul>
				<p>Ces boutons sont accessibles directement depuis la page des candidatures et des Groupes.</p>
			</section>

			<section id="groupes">
				<h3>6. Gestion des groupes</h3>
				<h4>6.1 Accès aux groupes</h4>
				<p>Depuis le menu principal, cliquer sur <strong>Groupes</strong>.</p>

				<h4>6.2 Création d’un nouveau groupe</h4>
				<ol>
					<li>Accéder à la section <strong>Paramètres</strong>.</li>
					<li>Ouvrir <strong>Paramètre du groupe</strong>.</li>
					<li>Cliquer sur <strong>Créer un nouveau groupe</strong>.</li>
					<li>Renseigner les informations demandées.</li>
					<li>Valider la création.</li>
				</ol>

				<h4>6.3 Consultation des groupes</h4>
				<p>Cliquer sur <strong>Voir tous les groupes</strong> pour afficher la liste complète des groupes existants.</p>

				<h4>6.4 Paramètre d'un groupe</h4>

				<p>Va dans <strong>Groupe</strong>. Puis, appuier sur un groupe. Enfin, appuier sur le bouton <strong>paramètre</strong> à droite et les paramètres d un groupe en particulier est là. </p>
			</section>

			<section id="parametres-compte">
				<h3>7. Paramètres du compte</h3>
				<p>Va dans l'onglet <strong>Paramètre</strong>. Appuie sur espace compte.</p>
				<p>La page <strong>Paramètres</strong> permet de gérer les aspects liés au compte administrateur.</p>

				<h4>7.1 Changer le mot de passe</h4>
				<ol>
					<li>Accéder à <strong>Paramètres</strong>.</li>
					<li>Cliquer sur <strong>Changer de mot de passe</strong>.</li>
					<li>Saisir l’ancien mot de passe.</li>
					<li>Entrer le nouveau mot de passe.</li>
					<li>Confirmer la modification.</li>
				</ol>
				<p class="info">🔐 Il est recommandé d’utiliser un mot de passe fort.</p>

				<h4>7.2 Créer un nouveau compte administrateur</h4>
				<ol>
					<li>Aller dans <strong>Paramètres</strong>.</li>
					<li>Cliquer sur <strong>Créer un nouveau compte</strong>.</li>
					<li>Renseigner les informations nécessaires.</li>
					<li>Valider la création.</li>
				</ol>

				<h4>7.3 Supprimer un compte administrateur</h4>
				<p>Sélectionner l’option <strong>Supprimer un compte administrateur</strong>.</p>
				<p>Confirmer l’action.</p>
				<p class="warning">⚠️ Cette action est irréversible.</p>
			</section>

			<section id="securite">
				<h3>8. Sécurité de l’application</h3>
				<p>Il existe deux type d'utilisateurs</p>
				<ul>
					<li>Les etudiants qui veullent faire un stage au sein de la DGI</li>
					<li>Les Administreateurs (Accès limiter)</li>
					<li>Les supers Administratuers</li>
				</ul>
				<p>Ces mesures garantissent la confidentialité et l’intégrité des données.</p>
			</section>

			<section id="bonnes-pratiques">
				<h3>9. Bonnes pratiques d’utilisation</h3>
				<ul>
					<li>Se déconnecter après chaque session</li>
					<li>Ne pas partager ses identifiants</li>
					<li>Mettre à jour régulièrement les mots de passe</li>
					<li>Vérifier les données avant exportation</li>
				</ul>
			</section>

			<section id="conclusion">
				<h3>10. Conclusion</h3>
				<p>L’application Gestion des Candidatures des Stagiaires constitue un outil efficace pour la DGI Madagascar dans le suivi et l’organisation des demandes de stage. Elle améliore la productivité, réduit les tâches manuelles et assure une meilleure gestion des informations.</p>
				<p>Ce guide permet une prise en main rapide et structurée de l’application par les administrateurs.</p>
			</section>
		</main>

		<footer>
			<p>Fin du guide d’utilisation</p>
		</footer>


		</div>


	)

}