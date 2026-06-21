# Loglines

## File name & folder

### Folder

Folder name will be in lowercase , any multiple words folder title will be seperated by dash '-'
example: pagination , sales-order , etc.

### File

Any file name is with this format all lowercase
<name>.<type>.<filetype>

<name> could be component name , page name , etc.
<type> is the file type, like component , page , etc.
<filetype> is just the file type , .tsx , .css , etc.

## Developing

1. Create env file
2. create github token

   https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens

3. set `loglines-component` source before installing component

```bash

# A. Change manual in package.json
{
    ...
    "loglines-component": "github:Onebyone-2024/loglines-component#release-tag",
    ...
}


# B. Get automatically the new release of loglines component
npm run install:component


# C. Get the loglines-component on local
npm run install:component
{
    ...
    "loglines-component": "file:/folder-to-loglines-component/dist-local",
    ...
}

# example:
file:/Users/onebyone/Documents/loglines-component-devopment/dist-local

```

4. install All Dependencies from package json

```
npm install --save
```

- Jq

```
# Windows
mkdir -p $HOMEPATH/bin
curl -L -o $HOMEPATH/bin/jq.exe https://github.com/stedolan/jq/releases/latest/download/jq-win64.exe

# Mac
brew install jq
source ~/.bash_profile
source ~/.zshrc

# Check Version
jq -- version
```

4. run the application

```
npm start
```

## BUILD

1. add build folder on env
2. npm run deploy

## Translation (I18n) - Will update soon

- Library: React i18Next
- Translation source on `public/locales/{language}/translateion.json`
- To generate the types , use this fuction

```
npm run interface
```

- <b> Don't Change </b> anything on this folder

```
- src/@types/i18next.resources.d.ts
- src/@types/i18next.d.ts
```

- for default translation , use `ChatGpt` instead
