```markdown
# Comat Digital Plan - Documentation Technique

## Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- **Node.js 18+**  
  ```
  node -v # Vérifiez la version
  ```
- **npm 9+** ou **Yarn 1.22+**  
  ```
  npm -v || yarn -v
  ```
- **Git**  
  ```
  git --version
  ```
- **Expo CLI** (optionnel pour le déploiement)  
  ```
  npm install -g expo-cli
  ```
- **Expo Go** (App mobile pour tester)

---

## 🛠 Installation

### 1. Cloner le dépôt
```
git clone https://github.com/votre-utilisateur/comat-digital-plan.git
cd comat-digital-plan
```

### 2. Installer les dépendances
```
npm install
# ou
yarn
```

### 3. Configurer les variables d'environnement
Créez un fichier `.env` à la racine (copiez le modèle) :
```
cp .env.example .env
```
Remplissez les clés API nécessaires :
```
API_KEY="votre_clé_ici"
EXPO_PUBLIC_API_URL="https://api.comat.com"
```

---

## 🚀 Exécution en mode développement

### Démarrez le serveur Expo :
```
npm start
# ou
expo start
```

#### Options :
- **Android** : Appuyez sur `a` dans le terminal  
- **iOS** : Appuyez sur `i` (nécessite Xcode sur macOS)  
- **Web** : Appuyez sur `w`  

Scannez le QR code avec l'app **Expo Go** (mobile).

---

## 🔧 Configuration Avancée

### EAS (Expo Application Services)
Pour les builds en production :
```
npm install -g eas-cli
eas login
```

### Outils recommandés
- **Android Studio** (émulateur Android)  
- **Xcode** (iOS Simulator)  
- **VS Code** avec extensions :
  - ESLint
  - Prettier
  - Expo Tools

---

## 🧪 Tests & Qualité de code

### Lancer les tests
```
npm test
```

### Vérifier le linting
```
npm run lint
```

### Formater le code
```
npm run format
```

---

## 🚚 Déploiement

### 1. Build de production
```
eas build --platform android|ios|all
```

### 2. Soumettre aux stores
```
eas submit --platform ios
```

### 3. Déploiement web
```
expo export:web
npm run deploy-web
```

---

## ⚠️ Dépannage

### Problèmes courants
- **Erreurs de version Node.js** : Utilisez [nvm](https://github.com/nvm-sh/nvm)
- **iOS Simulator non détecté** : Lancez Xcode > Preferences > Locations > Command Line Tools
- **Erreurs Android** : Vérifiez `ANDROID_HOME` dans l'environnement
- **Cache corrompu** :  
  ```
  npm cache clean --force
  rm -rf node_modules
  npm install
  ```

---

## 📚 Ressources

- [Documentation Expo](https://docs.expo.dev/)
- [Guide EAS](https://docs.expo.dev/build/introduction/)
- [Dépôt GitHub](https://github.com/votre-utilisateur/comat-digital-plan)
- [Contributing Guidelines](CONTRIBUTING.md)

```