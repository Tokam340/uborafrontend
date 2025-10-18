import React from 'react';
import './index.css';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer'
import { Link } from 'react-router-dom';


export default function CoursEO() {
    return(
        <>
            <Navbar/>
            <section class="banner-container">
                <div class="banner-content">
                    <h1 class="banner-title">Expression Orale</h1>
                    <p class="banner-subtitle">L’épreuve d’expression orale du TCF Canada évalue la capacité des candidats à s’exprimer avec clarté et cohérence en français. Elle s’adresse aux personnes souhaitant immigrer ou obtenir la citoyenneté canadienne selon les critères d’Immigration, Réfugiés et Citoyenneté Canada (IRCC).</p>
                </div>
            </section>

<div class="lesson-container">
    <h2 class="lesson-title">Leçon 0 : Introduction au TCF CANADA</h2>
    <hr class="lesson-divider"/>
    <div class="lesson-content">
        <p>Le TCF Canada (test de connaissance du français) est composé de 4 épreuves. Le TCF évalue les compétences en français langue générale en compréhension orale, en compréhension écrite, en l’expression orale et en l’expression écrite. Le TCF Canada se présente sous la forme de 39 questions à choix multiple pour la compréhension orale et 39 questions à choix multiple pour la compréhension écrite, chaque question du TCF canada n’ayant qu’une seule réponse correcte (toutes les questions de compréhension sont organisées par niveau de difficulté progressive) ; de 3 tâches pour l’expression orale, et de 3 tâches pour l’expression écrite. Le résultat obtenu au test donne lieu à la délivrance d’une attestation de niveau (valable 2 ans).</p>
        
        <h2 class="lesson-title">Quatre épreuves obligatoires :</h2>
        <hr class="lesson-divider"/>

        <div class="modules-wrapper">
            <div class="module-pair">
                <div class="module" id="module-comprehension-ecrite">
                    <div class="circle-container">
                        <div class="circle-eo">
                            <span>Durée: 60 min</span>
                        </div>
                    </div>
                    <div class="module-text">Compréhension Écrite (39 questions)</div>
                </div>
        
                <div class="module" id="module-expression-ecrite">
                    <div class="circle-container">
                        <div class="circle-eo">
                            <span>Durée: 60 min</span>
                        </div>
                    </div>
                    <div class="module-text">Expression Écrite (03 tâches)</div>
                </div>
            </div>
        
            <div class="module-pair">
                <div class="module" id="module-comprehension-orale">
                    <div class="circle-container">
                        <div class="circle-eo">
                            <span>Durée: 35 min</span>
                        </div>
                    </div>
                    <div class="module-text">Compréhension Orale (39 questions)</div>
                </div>
        
                <div class="module" id="module-expression-orale">
                    <div class="circle-container">
                        <div class="circle-eo">
                            <span>Durée: 12 min</span>
                        </div>
                    </div>
                    <div class="module-text">Expression Orale (03 tâches)</div>
                </div>
            </div>
        </div>
    </div>
</div>


<div class="section-separator"></div>


<div class="new-lesson-container">
    <h2 class="new-lesson-title">Leçon 1 : Méthodologie de l'Expression Orale</h2>
    <hr class="new-lesson-divider"/>
    <div class="new-lesson-content">
        <p>Dans cette section, nous aborderons les techniques essentielles pour réussir les tâches d’expression orale dans le TCF Canada. Chaque tâche sera analysée en détail, avec des conseils pratiques pour structurer vos idées. L’épreuve d’EO au TCF Canada est composée de 3 tâches de niveau de difficulté croissant. La durée est limitée à 12 minutes environ. L’objectif général de cette épreuve est d’évaluer votre niveau du français parlé. Ainsi vous devez montrer votre capacité à vous exprimer sur de nombreuses situations :</p>
        <ul>
            <li>Parlez de vous, de votre environnement, familial et professionnel</li>
            <li>Poser des questions adaptées à la situation de communication proposée</li>
            <li>Donner votre opinion et expliquer les avantages et inconvénients d’un projet, exprimer votre accord et désaccord</li>
            <li>Présenter une argumentation claire et structurée dans un style approprié dans le contexte</li>
            <li>Présenter de façon détaillée et structurée des sujets complexes, les développer et conclure</li>
        </ul>
    </div>
</div>


<div class="structure-container">
    <h2 class="structure-title">Structure des 03 tâches</h2>
    <hr class="new-lesson-divider"/>

    
    <div class="task-wrapper">
        <div class="task-header">Tâche 1 : Présentation</div>
        <div class="task-content">
            <div class="task-block">
                <h3 class="task-block-title">
                    <ul>
                        <li>Entretien dirigé sans préparation</li>    
                        <li>Durée de l’échange : 2 minutes</li>   
                        <li>Objectif de la tâche : le candidat fait preuve de sa capacité à échanger avec une personne qu’il ne connait pas. (L’examinateur)</li>    
                    </ul>
                </h3>
                <p class="vertical-text">
                    <p><span class="span-text">METHODOLOGIE : PRESENTATION ET PROFIL</span><br/><br/></p>
                    <p><span class="span-text">1. Présentation</span><br/><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;<span class="span-text">a- Salutation :</span><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Ex : Bonjour Monsieur,<br/><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;<span class="span-text">b- Prénom et nom :</span><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Ex : Je m’appelle Carine Affo.<br/><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;<span class="span-text">c- Âge :</span><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Ex : Je suis âgée de 32 ans.<br/><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;<span class="span-text">d- Profession :</span><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Ex : Je suis programmeur informatique.<br/><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;<span class="span-text">e- Nationalité :</span><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Je suis Camerounaise.<br/><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;<span class="span-text">f- Position familiale :</span><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Je suis la cadette d’une fratrie de 05 enfants.<br/><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;<span class="span-text">g- Situation matrimoniale :</span><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Je suis mariée, avec 01 enfant : un garçon de 4 ans.<br/><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;<span class="span-text">h- Quartier et ville de résidence :</span><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Je réside à Denver, Bonamoussadi dans la ville de Douala.<br/><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;<span class="span-text">i- Loisir préféré :</span><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Mon sport préféré est la natation et je le pratique régulièrement.<br/><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;<span class="span-text">j- Caractères :</span><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Je suis une femme simple, gentille, humble, travailleuse et honnête.<br/><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;<span class="span-text">k- Couleur préférée :</span><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Ma couleur préférée est le vert, c’est pourquoi la plupart de mes vêtements ont cette couleur.<br/><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;<span class="span-text">l- Couple :</span><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Concernant mon couple, j’ai connu mon époux en 2015 et nous nous sommes mariés en 2022. Notre union est basée sur le dialogue et l’entraide.<br/><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;<span class="span-text">m- Projet :</span><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Actuellement, nous avons un projet, celui d’immigrer au Canada afin de pouvoir réaliser nos rêves.<br/><br/>
                    </p>
                    <p><span class="span-text">2. Profil</span><br/><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;<span class="span-text">a- Cursus scolaire :</span><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Après mon baccalauréat scientifique obtenu en 2014 au lycée bilingue de Bonamoussadi, j’ai réussi le concours d’entrée à l’institut universitaire de technologie de Douala. Après 3 ans de formation dans cet institut, j’ai reçu le diplôme de licence de technologie en génie logiciel en 2017.<br/><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;<span class="span-text">b- Expérience professionnelle :</span><br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Je suis développeur web/mobile à Smart-Corporation, en tant que responsable du contrôle et sécurité Back-end, depuis 2018.<br/><br/>
                </p>
                </p>
            </div>
        </div>
    </div>
</div>

<div class="new-lesson-container-application">     
    <div class="new-lesson-application">
        <div class="green-title-box">
            <h2 class="new-lesson-title-application">Exercice d'application : Présentation de niveau C2</h2>
        </div>
        <div class="new-lesson-content-application">
            <p class="subject-text">Présentation et profil</p>
        </div>

        <div class="new-lesson-content-application">
            <p class="subject-text-text">
                
                <p>Bonjour monsieur,</p>

    <p>Je m’appelle Carine Affo, j'ai 32 ans. Je suis programmeur informatique. De nationalité camerounaise, Je suis la cadette d’une fratrie de cinq enfants. Mariée, je suis l’heureuse mère d’un garçon de 4 ans. Nous résidons à Denver, Bonamoussadi dans la ville de Douala. Mon sport préféré est la natation, que je pratique régulièrement. De nature simple, gentille, humble, travailleuse et honnête, j’affectionne particulièrement la couleur verte, d’où la prédominance de cette teinte dans ma garde-robe.</p>

    <p>Concernant mon couple, j’ai rencontré mon époux en 2015, et nous nous sommes mariés en 2022. Notre union repose sur le dialogue et l’entraide. Actuellement, nous avons un projet commun : immigrer au Canada afin de réaliser nos rêves.</p>

    <p>Pour ce qui est de mon parcours scolaire et professionnel, j’ai obtenu mon baccalauréat scientifique en 2014 au lycée bilingue de Bonamoussadi. Par la suite, j’ai réussi le concours d’entrée à l’institut universitaire de technologie de Douala, où j’ai poursuivi une formation de trois ans. En 2017, j’ai décroché mon diplôme de licence de technologie en génie logiciel. Depuis 2018, je travaille en tant que développeur web/mobile chez Smart-Corporation, où j’occupe le poste de responsable du contrôle et sécurité Back-end.</p>


                <strong> Durée : 2 minutes : 95 mots </strong>
            </p>
           
        </div>
        
    </div>
</div>

<div class="info-box-box-box">
    <p class="info-text-box-box">
        BON A SAVOIR : La tâche 1 consiste à la rédaction d’un message pour décrire, raconter et/ou expliquer, adressé à un ou plusieurs destinataires, dont le statut a été précisé dans la consigne. <br/><br/>

Minimum 60 mots /maximum 120 mots.
    </p>
</div>

<div class="task-wrapper">
    <div class="task-header">Tâche 2 : Structure de la tâche</div>
    <div class="task-content">
        <div class="task-block">
            <h3 class="task-block-title">
                <ul class="styled-list">
                    <li>Exercice en interaction avec préparation</li>    
                    <li>Durée : 5 minutes 30</li>
                    <li>2 minutes de préparation</li>
                    <li>3 minutes 30 d’échange</li>   
                    <li>Objectif de la tâche : le candidat fait preuve de sa capacité à obtenir des informations dans une situation de la vie quotidienne courante.</li>
                    <li>Les statuts de l’interlocuteur et du candidat sont précisés dans la consigne.</li>
                    <li>Le candidat est autorisé à prendre de courtes notes pendant le temps de préparation de la tâche.</li>    
                </ul>
                
            </h3>
            <div class="content">
                <p class="section-title">2. Méthodologie</p>

                <p>a- Salutation</p>
                <p>Exemple : bonjour, ou bon après-midi</p>

                <p>b- Introduction</p>
                <ul>
                    <li>En tâche 2, la conversation peut être informelle (dans le cas où vous poserez des questions à un ami) ou formelle (dans le cas où vous poserez des questions à un inconnu).</li>
                    <li>Ex (Conversation informelle) : j’ai appris que tu veux préparer un dîner avec tes amis ; à cet effet, je voudrais te poser quelques questions afin de t’aider stp. / J’ai appris que tu as perdu ton travail ; pour cela, j’aimerais te poser quelques questions afin de t’aider à retrouver un autre stp.</li>
                    <li>Ex (Conversation formelle) : j’ai appris que vous voulez préparer un dîner avec vos amis ; à cet effet, je voudrais vous poser quelques questions afin de vous aider svp. / J’ai appris que vous avez perdu votre travail ; pour cela, j’aimerais vous poser quelques questions afin de vous aider à retrouver un autre svp.</li>
                </ul>

                <p class="section-title">3. La phase de questions</p>
                <ul>
                    <li>Utilisez les expressions de questionnement telles que : où ? Quel ? Qui ? Est-ce que ? Avez-vous ? Serez-vous ? Comment ? Pourquoi ?</li>
                    <li>Exemple : Quelle est l’heure du dîner ? / Avez-vous d’autres expériences professionnelles ?</li>
                </ul>

                <p class="section-title">4. Le remerciement</p>
                <ul>
                    <li>Exemple : je te remercie pour ta disponibilité et surtout de m’avoir donné ces informations.</li>
                </ul>

            
            </div>
        </div>
    </div>
</div>


<div class="new-lesson-container-application">     
    <div class="new-lesson-application">
        <div class="green-title-box">
            <h2 class="new-lesson-title-application">Exemple de dialogue de niveau C2</h2>
        </div>
        <div class="new-lesson-content-application">
            <p class="subject-text">Sujet : Je suis un(e) ami(e). Vous cherchez un emploi. Vous allez à un entretien professionnel la semaine prochaine. Demandez-moi des conseils pour réussir votre entretien (comportement, vêtements, préparatifs, etc.).
            </p>
        </div>

        <div class="new-lesson-content-application">
            <p class="subject-text-text">
                
                
                <span class="span-text">Exemple de dialogue :<br/><br/></span>
                
               
                Candidat : Bonjour ! Je vais passer un entretien d’embauche la semaine prochaine, et je voudrais avoir quelques conseils. D’abord, selon toi, comment devrais-je me comporter pendant l’entretien ?<br/><br/>

                Interlocuteur : Bonjour ! Pendant l’entretien, reste calme et confiant. Réponds directement aux questions et évite de t’étendre inutilement.<br/><br/>

                Candidat : D’accord. Et, selon toi, est-il important que je pose des questions à mon interlocuteur ou dois-je seulement répondre à celles qu’il pose ?<br/><br/>

                Interlocuteur : Poser des questions est une bonne idée, surtout si elles portent sur l’entreprise ou le poste.<br/><br/>

                Candidat : Merci. Par ailleurs, concernant ma tenue, est-ce mieux de porter quelque chose de très formel ou une tenue plus simple mais professionnelle pourrait suffire ?<br/><br/>

                Interlocuteur : Une tenue formelle est toujours mieux.<br/><br/>

                Candidat : Quelle tenue par exemple ?<br/><br/> 

                Interlocuteur : Par exemple, une chemise, un pantalon classique, et des chaussures adaptées sont parfaits.<br/><br/>

                Candidat : Très bien. Autre chose, que devrais-je préparer avant l’entretien pour être sûr de faire bonne impression ?<br/><br/>

                Interlocuteur : Apprends-en davantage sur l’entreprise, révise bien ton CV, et prépare des réponses aux questions classiques, comme celles sur tes motivations ou tes compétences.<br/>

                Candidat : D’accord, c’est noté. Enfin, aurais-tu un conseil spécifique pour gérer le stress ?<br/><br/>

                Interlocuteur : Oui. Respire profondément avant de commencer, et pense à des expériences positives qui te rendent confiant.<br/><br/>

                Candidat : Merci pour ces conseils, je vais bien m’y préparer.<br/><br/>

                Interlocuteur : Je suis sûr que tu feras bonne impression. Bonne chance !<br/><br/>
                <strong> Durée : 3 minutes 30 secondes </strong>
            </p>
        </div>
        
    </div>
</div>

<div class="info-box-box-box">
    <p class="info-text-box-box">
        <br/>BON A SAVOIR : La tâche 2 consiste à la rédaction d’un article, d’un courrier, d’une note, etc. À l’intention

        Minimum 120 mots/maximum 150 mots.
    </p>
</div>

    
<div class="task-wrapper">
    <div class="task-header">Tâche 3 : Exprimez votre point de vue</div>
    <div class="task-content">
        <div class="task-section">
            <h3 class="task-title">
                <ul class="styled-list">
                    <li>Expression d’un point de vue sans préparation.</li>    
                    <li>Durée de l’échange : 4 minutes 30 sec</li>
                    <li>2 minutes de préparation</li>
                    <li>Objectif de la tâche : faire preuve de sa capacité à parler de manière spontanée et convaincante à répondant à une question choisie par l’examinateur</li>      
                </ul>
            </h3>
            <div class="task-details">
                <p class="section-heading">1. Méthodolie</p>
            
                <p class="section-heading">a- Comprendre le sujet</p>
                <p>Qu’est-ce que qu’on me demande dans ce sujet ?.</p>
            
                <p class="section-heading">b- Donner votre point de vue sous forme d’introduction</p>
                <p>Exprimez votre opinion personnelle sur le sujet en utilisant une argumentation cohérente.</p>
                <p class="section-heading">c- Donner vos arguments pour défendre votre point de vue suivi des exemples (Argument + Explication + Exemple)</p>
                <p class="section-heading">d- Faire une conclusion</p>
                
            </div>
        </div>

        <div class="task-section">
            <h3 class="task-title">Exemple</h3>
            <div class="document-wrapper">
                <p class="document-heading">Sujet : Pour gagner beaucoup d’argent, il est indispensable d’avoir fait des études. Êtes-vous d’accord avec cette affirmation ?</p>
            </div>

            <h3 class="task-title correction-title">Modèle de correction</h3>
            <div class="correction-section">
                <p class="section-heading">1. Courte introduction</p>
                <p>Cette question touche à l’un des grands débats de notre époque, à savoir le lien entre études et réussite financière. Personnellement <span class="span-color">(connecteur logique),</span>je ne suis pas d’accord avec cette affirmation.</p>
        
                <p class="section-heading">2. Présentez vos arguments</p>
                <p>D’abord <span class="span-color">(connecteur logique),</span> il existe de nombreux exemples de personnes ayant réussi sans avoir suivi une formation académique. Bill Gates, par exemple, a quitté Harvard pour fonder Microsoft, et aujourd’hui il est l’un des hommes les plus riches du monde <span class="span-color">(Exemple)</span>.
                    Ensuite <span class="span-color">(connecteur logique),</span> certaines carrières dans des secteurs comme l’artisanat ou la vente nécessitent peu ou pas de diplômes, mais offrent des opportunités financières intéressantes. En effet, de nombreux entrepreneurs ont bâti leur fortune en exploitant leur savoir-faire ou leur réseau <span class="span-color">(argument)</span>.</p>
        
                <p class="section-heading">3. conclusion</p>
                <p>En conclusion <span  class="span-color">(connecteur logique),</span> bien que l’éducation puisse faciliter certaines carrières, elle n’est pas la condition sine qua non pour réussir financièrement. L’important est la compétence et la capacité à saisir les opportunités.</p>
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

/
<div class="advice-section-container">
    <h1 class="advice-section-title">Conseils pratiques pour réussir l'épreuve d'expression orale</h1>
    <hr class="advice-section-divider"/>
    <div class="advice-section-content">
        <p>Dans cette section, nous vous donnerons cinq conseils pratiques pour aborder avec succès les tâches d'expression orale dans le TCF Canada. Chaque conseil est essentiel pour bien vous exprimer de manière fluide et cohérente.</p>
        
        
        <h4 class="advice-title">Conseil 1 : Bien comprendre la consigne</h4>
        <p>Avant de commencer à parler, lisez attentivement la consigne et assurez-vous de bien comprendre le sujet. Cela vous permettra de structurer vos idées et de répondre précisément aux attentes.</p>
        
        
        <h4 class="advice-title">Conseil 2 : Organiser vos idées</h4>
        <p>Prenez un moment pour organiser mentalement vos idées avant de parler. Planifiez une introduction claire, développez vos arguments de manière cohérente et terminez par une conclusion. Cela vous aidera à rester structuré dans votre discours.</p>
        
        
        <h4 class="advice-title">Conseil 3 : Utiliser un vocabulaire varié et précis</h4>
        <p>Utilisez un vocabulaire varié pour enrichir votre discours et montrer votre maîtrise de la langue. Essayez d'éviter les répétitions et les expressions trop simples. Utilisez des synonymes et des tournures de phrases adaptées au sujet.</p>
        
        
        <h4 class="advice-title">Conseil 4 : Parler clairement et avec assurance</h4>
        <p>Une prononciation claire et un ton assuré sont essentiels pour réussir. Parlez à un rythme modéré et assurez-vous d'articuler chaque mot correctement. N’hésitez pas à prendre des pauses pour mieux structurer votre discours et éviter les hésitations.</p>
        
        
        <h4 class="advice-title">Conseil 5 : Gérer le temps efficacement</h4>
        <p>La gestion du temps est cruciale pendant l’épreuve orale. Respectez le temps imparti pour chaque tâche, que ce soit pour la préparation ou pour l’exposé lui-même. Entraînez-vous à gérer votre temps pour ne pas dépasser les limites fixées.</p>
    </div>
</div>



<div class="highlighted-info-container">
    <h2 class="highlighted-info-text"> Tableau de correspondance des scores au TCF CANADA</h2>
    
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
    <Link to="/entrainement" class="custom-rectangle">S'entraîner gratuitement</Link>
    {/* <a href="anciens-sujets.html" class="custom-rectangle">Voir les anciens sujets</a> */}
    <Link to="/pack" class="custom-rectangle">Acheter un pack</Link>
</div>


<Footer/>

{/* <script src="jscoursEO.js"></script>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha3/dist/js/bootstrap.bundle.min.js"></script> */}




        </>
    );
}