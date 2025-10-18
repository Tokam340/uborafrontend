import React from 'react';
import './index.css';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer'
import { Link } from 'react-router-dom';


export default function CoursEE() {
    return(
        <>
            <Navbar/>
            <section class="banner-container-ee">
                <div class="banner-content-ee">
                    <h1 class="banner-title-ee">Expression Écrite</h1>
                    <p class="banner-subtitle-ee">L’épreuve d’expression écrite du TCF Canada évalue la capacité des candidats à s’exprimer avec clarté et cohérence en français. Elle s’adresse aux personnes souhaitant immigrer ou obtenir la citoyenneté canadienne selon les critères d’Immigration, Réfugiés et Citoyenneté Canada (IRCC).</p>
                </div>
            </section>
<div class="lesson-container-ee">
    <h2 class="lesson-title-ee">Leçon 0 : Introduction au TCF CANADA</h2>
    <hr class="lesson-divider-ee"/>
    <div class="lesson-content-ee">
        <p>Le TCF Canada (test de connaissance du français) est composé de 4 épreuves. Le TCF évalue les compétences en français langue générale en compréhension orale, en compréhension écrite, en l’expression orale et en l’expression écrite. Le TCF Canada se présente sous la forme de 39 questions à choix multiple pour la compréhension orale et 39 questions à choix multiple pour la compréhension écrite, chaque question du TCF canada n’ayant qu’une seule réponse correcte (toutes les questions de compréhension sont organisées par niveau de difficulté progressive) ; de 3 tâches pour l’expression orale, et de 3 tâches pour l’expression écrite. Le résultat obtenu au test donne lieu à la délivrance d’une attestation de niveau (valable 2 ans).</p>
        
        <h2 class="lesson-title-ee">Quatre épreuves obligatoires :</h2>
        <hr class="lesson-divider-ee"/>

        <div class="modules-wrapper">
            <div class="module-pair">
                <div class="module" id="module-comprehension-ecrite">
                    <div class="circle-container-ee">
                        <div class="circle-ee">
                            <span>Durée: 60 min</span>
                        </div>
                    </div>
                    <div class="module-text-ee">Compréhension Écrite (39 questions)</div>
                </div>
        
                <div class="module" id="module-expression-ecrite">
                    <div class="circle-container-ee">
                        <div class="circle-ee">
                            <span>Durée: 60 min</span>
                        </div>
                    </div>
                    <div class="module-text-ee">Expression Écrite (03 tâches)</div>
                </div>
            </div>
        
            <div class="module-pair">
                <div class="module" id="module-comprehension-orale">
                    <div class="circle-container-ee">
                        <div class="circle-ee">
                            <span>Durée: 35 min</span>
                        </div>
                    </div>
                    <div class="module-text-ee">Compréhension Orale (39 questions)</div>
                </div>
        
                <div class="module" id="module-expression-orale">
                    <div class="circle-container-ee">
                        <div class="circle-ee">
                            <span>Durée: 12 min</span>
                        </div>
                    </div>
                    <div class="module-text-ee">Expression Orale (03 tâches)</div>
                </div>
            </div>
        </div>
    </div>
</div>

<div class="new-lesson-container">
    <h2 class="lesson-title-ee">Leçon 2 : Méthodologie de l'Expression Écrite</h2>
    <hr class="lesson-divider-ee"/>
    <div class="new-lesson-content-ee">
        <p>Dans cette section, nous aborderons les techniques essentielles pour réussir les tâches d’expression écrite dans le TCF Canada. Chaque tâche sera analysée en détail, avec des conseils pratiques pour structurer vos idées... Le TCF Canada est composé de 4 épreuves. Le TCF évalue les compétences en français langue générale en compréhension orale, en compréhension écrite, en l’expression orale et en l’expression écrite. Le TCF Canada se présente sous la forme de 39 questions à choix multiple pour la compréhension orale et 39 questions à choix multiple pour la compréhension écrite, chaque question du TCF canada n’ayant qu’une seule réponse correcte (toutes les questions de compréhension sont organisées par niveau de difficulté progressive) ; de 3 tâches pour l’expression orale, et de 3 tâches pour l’expression écrite. Le résultat obtenu au test donne lieu à la délivrance d’une attestation de niveau (valable 2 ans).</p>
    </div>
</div>

<div class="structure-container">
    <h2 class="structure-title-ee">Structure des 03 tâches</h2>
    <hr class="structure-divider"/>

    <div class="task-wrapper">
        <div class="task-header-ee">Tâche 1 : Structure d'un courriel (Mail)</div>
        <div class="task-content">
            <div class="task-block">
                <h3 class="task-block-title-ee">
                    L'objectif est de décrire, ou de raconter un message à un ou plusieurs destinataires.
                </h3>
                <p class="vertical-text">
                    <p><span>1. En-tête</span><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;DE : Adresse e-mail de l’expéditeur<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;A : Adresse e-mail du destinataire<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;Objet : Titre concis et descriptif de l’objet du mail.<br/><br/></p>
                    <p><span>2. Salutation</span><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;Débuter le mail avec une formule de politesse et un salut personnel (ex : Bonjour 
                    Jacques, comment vas-tu ?)<br/><br/></p>
                    <p><span>3. Objectif général</span><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;Indiquer clairement le but de l’envoi du mail (ex : Je t’écris ce mail pour te faire part 
                    que je serai à Paris.)<br/><br/></p>
                    <p><span>4. Détails</span><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;Fournir des informations supplémentaires sur les circonstances entourant l’objet du 
                    mail (QUI ? QUOI ? QUAND ? OU ? AVEC QUI ?)<br/><br/></p>
                    <p><span>5. Attentes et souhaits</span><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;Exprimer les attentes concrètes (ex : J’aimerais que tu m’indiques des endroits 
                    branchés à visiter) ainsi que des souhaits abstraits (ex : J’ai hâte de passer un séjour 
                    agréable dans ta ville grâce à ton aide).<br/><br/></p>
                    <p><span>6. Formules de conclusion</span><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;Terminer le mail avec une formule de conclusion appropriée (ex : Au revoir, prends 
                    soin de toi, à très bientôt…etc.)</p>
                </p>
            </div>
        </div>
    </div>

    <div class="new-lesson-container-application">     
        <div class="new-lesson-application">
            <div class="green-title-box-ee">
                <h2 class="new-lesson-title-application">Exercice d'application : Rédaction de niveau C2</h2>
            </div>
            <div class="new-lesson-content-application">
                <p class="subject-text-ee">Sujet : Envoyez un courriel à votre ami pour l’inviter à dîner chez vous. Vous lui donnez 
                    votre adresse et l’heure de rendez-vous.</p>
            </div>

            <div class="new-lesson-content-application">
                <p class="subject-text-text">
                    
                    DE : fopa@prepatcf.com<br/>
                    À : franck@prepatcf.com<br/>
                    Objet : Invitation à dîner chez moi<br/><br/>
                    
                    
                    Salut Franck,<br/><br/>
                    
                
                    J’espère que tu vas bien ! Je t’écris ce mail pour t’inviter à dîner chez moi ce samedi soir.<br/><br/>
                    
                
                    Mon adresse est la suivante : Douala - Makepe au lieu dit entrée lycée. Le dîner débutera à 19h30, alors n’hésite pas à arriver un peu plus tôt si tu le souhaites.<br/><br/>
                    
                    
                    J’ai prévu de cuisiner quelques plats délicieux et j’espère que tu pourras te joindre à nous pour une soirée agréable et conviviale.<br/><br/>
                    
                    
                    N’hésite pas à me tenir informer si tu as besoin de quoi que ce soit. J’espère te voir samedi !<br/><br/>
                    À bientôt,<br/>
                    Fopa<br/><br/>

                    <strong> Nombre de mots : 95 mots </strong>
                </p>
            
            </div>
            
        </div>
    </div>

    <div class="info-box-box">
        <p class="info-text-box">
            BON A SAVOIR : La tâche 1 consiste à la rédaction d’un message pour décrire, raconter et/ou expliquer, adressé à un ou plusieurs destinataires, dont le statut a été précisé dans la consigne. <br/><br/>

            Minimum 60 mots /maximum 120 mots.
        </p>
    </div>

    <div class="task-wrapper-ee">
        <div class="task-header-ee">Tâche 2 : Structure d'un blog</div>
        <div class="task-content">
            <div class="task-block">
                <h3 class="task-block-title-ee">L'objectif est de rédiger un article pour plaire ou attirer</h3>
                <div class="content">
                    <p class="section-title">1. Titre accrocheur</p>
                    <ul>
                        <li>Il faut un titre attirant</li>
                        <li>Exemple : L’enseignement, un métier de nobles.</li>
                    </ul>
                
                    <p class="section-title">2. Introduction</p>
                    <ul>
                        <li>Dans le premier paragraphe, présentez de manière concise et attractive l’activité que vous souhaitez décrire. Présentez ici l’enseignement en donnant des informations pertinentes à ce sujet.</li>
                        <li>Vous présentez ici l’enseignement. C’est quoi ? Tu apportes des informations perspicaces là-dessus.</li>
                        <li>Exemple : Les enseignants jouent un rôle crucial dans la formation et développement de la jeunesse. En tant que passionné de transmission de connaissances et de développement personnel, je souhaite partager mon expérience en tant qu’enseignant avec vous aujourd’hui.</li>
                    </ul>
                
                    <p class="section-title">3. Votre expérience personnelle</p>
                    <ul>
                        <li>Présentez votre propre expérience en tant qu’enseignant. Partagez vos anecdotes, vos expériences positives et les défis que vous avez rencontrés dans ce métier.</li>
                        <li>Par exemple : « j’ai commencé ma carrière d’enseignement il y a cinq ans et je peux dire sans hésitation que c’est l’un des métiers les plus gratifiants que j’ai jamais exercés. J’ai eu la chance de travailler avec des élèves talentueux et passionnés qui m’ont inspiré chaque jour… »</li>
                    </ul>
                
                    <p class="section-title">4. Recommandations :</p>
                    <ul>
                        <li>Enfin des recommandations. Vous recommandez à des personnes qui suivent votre blog de s’intéresser à l’activité que vous décrivez. Tout dépendra de la consigne.</li>
                        <li>Exemple : Si vous êtes à la recherche de métier gratifiant et stimulant, je vous recommande fortement d’envisager l’enseignement. En tant qu’enseignant, j’ai eu la chance de voir les progrès de mes élèves et de les aider à réaliser leur potentiel. Alors n’hésitez pas à explorer ce domaine et à découvrir les nombreuses opportunités qu’il offre.</li>
                    </ul>
                
                    <p>Cette tâche requiert de structurer vos idées de manière cohérente avant de rédiger. Vous devez planifier l’introduction, le développement des arguments, et la conclusion pour assurer une rédaction fluide.</p>
                </div>
                
            </div>
        </div>
    </div>

    <div class="new-lesson-container-application">     
        <div class="new-lesson-application">
            <div class="green-title-box-ee">
                <h2 class="new-lesson-title-application">Exercice d'application : Rédaction de niveau C2</h2>
            </div>
            <div class="new-lesson-content-application">
                <p class="subject-text-ee">Sujet : Vous avez passé 6 mois à étudier dans une université à l’étranger. Ecrivez un 
                    blog pour partager votre expérience avec les membres de notre communauté.
                    </p>
            </div>

            <div class="new-lesson-content-application">
                <p class="subject-text-text">
                    
                    
                    Un séjour m’a changé la vie !<br/><br/>
                    
                
                    Je suis heureux de partager avec vous mon séjour linguistique qui avait lieu l’année 
            passée à Londres. En tant qu’un locuteur natif de français, j’ai rejoint le centre de langue EF qui m’a 
            offert l’opportunité d’étudier l’anglais pendant six mois dans l’une des meilleures 
            universités mondiales « Oxford ».<br/><br/>
                            
                        
            En effet, leur programme m’a permis d’améliorer et développer mes compétences. 
            De plus, cette expérience a aussi influencé ma vie sociale, car je suis devenu 
            autonome et plus ouvert sur le monde. En outre, j’ai eu l’occasion de tisser des 
            amitiés avec des gens formidables venus des quatre coins du monde. Enfin, j’ai 
            visité des endroits fabuleux comme le célèbre stade de Chelsea.
            <br/><br/>
                    
                    
                    Pour conclure, je suis content de vivre cette aventure avec le centre EF que je 
            recommande fortement et je vous incite à partager avec nous vos expériences à 
            l’étranger<br/><br/>

            <strong> Nombre de mots : 148 mots </strong>
                </p>
            </div>
            
        </div>
    </div>

    <div class="info-box-box">
        <p class="info-text-box">
            <br/>BON A SAVOIR : La tâche 2 consiste à la rédaction d’un article, d’un courrier, d’une note, etc. À l’intention de plusieurs destinataires pour faire un compte rendu d’expérience ou un récit.<br/> L’objectif : faire un récit, un compte rendu, dans le but de plaire ou d’attirer, de réconcilier, etc. Si c’est un mail, nous avons vu plus haut comment se structure un mail.<br/> 

            Minimum 120 mots/maximum 150 mots.
        </p>
    </div>

    <div class="task-wrapper-ee">
        <div class="task-header-ee">Tâche 3 : Structure d'un texte argumentatif</div>
        <div class="task-content">
            <div class="task-block">
                <h3 class="task-block-title-ee">L'objectif est de rédiger un texte argumentatif structuré et cohérent.</h3>
                <div class="task-details">
                    <p class="section-heading-ee">1. TITRE</p>
                    <p>Donnons un titre accrocheur qui reflète le sujet dont parlent les deux documents.</p>
                
                    <p class="section-heading-ee">2. Point de vue des deux documents</p>
                    <p>Résumez brièvement les opinions exprimées dans les deux documents.</p>
                
                    <p class="section-heading-ee">3. Votre point de vue :</p>
                    <p>Exprimez votre opinion personnelle sur le sujet en utilisant une argumentation cohérente.</p>
                
                    <p>Dans cette tâche, vous devrez exprimer votre réflexion personnelle sur un sujet donné. Vous devez être capable de formuler vos idées de manière structurée et de les soutenir par des exemples concrets tirés de votre expérience personnelle.</p>
                </div>
            </div>

            <div class="task-section">
                <h3 class="task-title-ee">Exemple</h3>
                <div class="document-wrapper-ee">
                    <p class="document-heading-ee">L’uniforme des étudiants pour ou contre.</p>
                    <div class="document-content">
                        <h4>Document 1 :</h4>
                        <p>Je pense que le port de l’uniforme scolaire est une excellente idée pour les élèves. Il aide à réduire la discrimination entre les élèves causée par la manière dont ils sont habillés. En portant l’uniforme, tous les élèves sont sur un pied d’égalité et n’ont pas à se soucier de leur apparence en comparaison avec celle des autres. Cela permet également aux élèves de se concentrer sur leur éducation plutôt que sur leur apparence. Mme X</p>
                    </div>
                    <div class="document-content">
                        <h4>Document 2 :</h4>
                        <p>Je suis en désaccord avec le port de l’uniforme scolaire. Les adolescents aiment s’exprimer par la manière dont ils s’habillent et porter des couleurs. L’uniforme les limite dans cette expression de soi et peut être oppressant. Je crois que les élèves devraient être autorisés à s’habiller comme ils le souhaitent, sous réserve de respecter les politiques de l’école en matière de décence et de sécurité. Mme Y</p>
                    </div>
                </div>

                <h3 class="task-title correction-title-ee">Modèle de correction</h3>
                <div class="correction-section">
                    <p class="section-heading-ee">1. Titre</p>
                    <p>Peut-on imposer l’uniforme à l’école ?</p>
            
                    <p class="section-heading-ee">2. Point de vue des deux documents</p>
                    <p>Avant chaque rentrée des classes, l’uniforme crée un débat...</p>
            
                    <p class="section-heading-ee">3. Votre point de vue :</p>
                    <p>Pour ma part, il me semble évident que le port d’une tenue scolaire unique...</p>
                </div>
            </div>
        </div>
    </div>


</div>


<div class="info-box-box">
    <p class="info-text-box">
        BON A SAVOIR : La tâche 3 consiste à la rédaction d’un texte (pour un journal, un site Internet, un collègue, un supérieur hiérarchique, etc.) qui compare deux points de vue portant sur un fait de société (1ère partie), exprimés dans deux documents courts et simples de 90 mots environ chacun. Le candidat prend position sur le thème traité dans les deux documents (2ème partie).<br/>

        Nombre de mots attendu : minimum 120 mots/maximum 180 mots. 
    </p>
</div>


<div class="advice-section-container">
    <h1 class="advice-section-title-ee">Conseils pratiques pour réussir l'épreuve d'expression écrite</h1>
    <hr class="advice-section-divider"/>
    <div class="advice-section-content">
        <p>Dans cette section, nous vous donnerons cinq conseils pratiques pour aborder avec succès les tâches d'expression écrite dans le TCF Canada. Chaque conseil est essentiel pour structurer vos idées et présenter un contenu clair et cohérent.</p>
        

        <h4 class="advice-title-ee">Conseil 1 : Bien comprendre la consigne</h4>
        <p>Avant de commencer à écrire, il est crucial de lire attentivement la consigne et de bien comprendre ce qui est demandé. Identifiez les mots-clés et assurez-vous que vous répondez exactement aux attentes de la tâche.</p>
        

        <h4 class="advice-title-ee">Conseil 2 : Planifier vos idées</h4>
        <p>Un bon plan est la base d'une expression écrite réussie. Prenez quelques minutes pour organiser vos idées. Commencez par définir l'introduction, le développement et la conclusion. Cela vous aidera à rester structuré tout au long de votre rédaction.</p>
        

        <h4 class="advice-title-ee">Conseil 3 : Utiliser un vocabulaire précis et varié</h4>
        <p>Variez votre vocabulaire pour rendre votre texte plus intéressant et démontrer votre maîtrise de la langue. Évitez les répétitions et essayez d'utiliser des synonymes. Cependant, assurez-vous que les mots que vous utilisez sont appropriés au contexte.</p>
        

        <h4 class="advice-title-ee">Conseil 4 : Respecter la structure du texte</h4>
        <p>Chaque texte doit avoir une structure claire : une introduction pour présenter le sujet, un développement pour argumenter, et une conclusion pour résumer vos idées. Chaque partie doit être bien distincte pour faciliter la lecture.</p>
        

        <h4 class="advice-title-ee">Conseil 5 : Relire et corriger votre texte</h4>
        <p>Avant de soumettre votre texte, prenez le temps de le relire pour corriger les fautes d'orthographe, de grammaire et de syntaxe. Une relecture attentive peut grandement améliorer la qualité de votre production écrite.</p>
    </div>
</div>


<div class="highlighted-info-container">
    <h2 class="highlighted-info-text-ee"> Tableau de correspondance des scores au TCF CANADA</h2>
    
</div>

<div class="score-table-container">
    <table class="score-table">
        <thead>
            <tr>
                <th>NCLC</th>
                <th>Compréhension orale</th>
                <th>Compréhension écrite</th>
                <th>Expression orale</th>
                <th>Expression écrite</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>10 et plus</td>
                <td>549 à 699<br/>(C1-C2)</td>
                <td>549 à 699<br/>(C1-C2)</td>
                <td>16 à 20<br/>(C1-C2)</td>
                <td>16 à 20<br/>(C1-C2)</td>
            </tr>
            <tr>
                <td>9</td>
                <td>523 à 548<br/>(C1)</td>
                <td>524 à 548<br/>(C1)</td>
                <td>14-15<br/>(C1)</td>
                <td>14-15<br/>(C1)</td>
            </tr>
            <tr>
                <td>8</td>
                <td>503 à 522<br/>(C1)</td>
                <td>499 à 523<br/>(B2-C1)</td>
                <td>12-13<br/>(B2)</td>
                <td>12-13<br/>(B2)</td>
            </tr>
            <tr>
                <td>7</td>
                <td>458 à 502<br/>(B2-C1)</td>
                <td>453 à 498<br/>(B2)</td>
                <td>10-11<br/>(B2)</td>
                <td>10-11<br/>(B2)</td>
            </tr>
            <tr>
                <td>6</td>
                <td>398 à 457<br/>(B1-B2)</td>
                <td>406 à 452<br/>(B2)</td>
                <td>7-8-9<br/>(B1)</td>
                <td>7-8-9<br/>(B1)</td>
            </tr>
            <tr>
                <td>5</td>
                <td>369 à 397<br/>(B1)</td>
                <td>375 à 405<br/>(B1-B2)</td>
                <td>6<br/>(B1)</td>
                <td>6<br/>(B1)</td>
            </tr>
            <tr>
                <td>4</td>
                <td>331 à 368<br/>(B1)</td>
                <td>342 à 374<br/>(B1)</td>
                <td>4-5<br/>(A2)</td>
                <td>4-5<br/>(A2)</td>
            </tr>
        </tbody>
    </table>
</div>

<div class="bouton-container">
    <Link to="/entrainement" class="custom-rectangle-ee">S'entraîner gratuitement</Link>
    <Link to="/pack" class="custom-rectangle-ee">Acheter un pack</Link>
</div>

<Footer />




{/* <script src="jscoursEE.js"></script>
<!-- Scripts JS -->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha3/dist/js/bootstrap.bundle.min.js"></script> */}




        </>
    );
}