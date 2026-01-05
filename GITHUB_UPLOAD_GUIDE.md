# GitHubアップロード完全ガイド

## 🎯 方法A：GitHub Desktop（推奨・最も簡単）

### ステップ1：GitHub Desktopをダウンロード

1. [https://desktop.github.com](https://desktop.github.com) にアクセス
2. 「Download for Windows」または「Download for Mac」をクリック
3. ダウンロードしたファイルをインストール

### ステップ2：GitHub Desktopにサインイン

1. GitHub Desktopを起動
2. 「Sign in to GitHub.com」をクリック
3. ブラウザが開くので、GitHubアカウントでログイン
4. 「Authorize desktop」をクリック

### ステップ3：プロジェクトを追加

1. GitHub Desktopで「File」→「Add Local Repository」をクリック
2. 「Choose...」をクリックして、このプロジェクトのフォルダを選択
   - `package.json`が入っているフォルダを選んでください
3. 「This directory does not appear to be a Git repository」と表示されたら
   - 「create a repository」をクリック
4. 以下のように入力：
   - **Name**: `first-career-diagnosis`（お好みで変更可）
   - **Description**: `ファーストキャリア診断システム`
   - **Git Ignore**: `Node`を選択
   - **Initialize this repository with a README**のチェックは**外す**
5. 「Create Repository」をクリック

### ステップ4：GitHubに公開

1. 左側のリストに変更されたファイルが表示されます
2. 左下の「Summary」に `Initial commit` と入力
3. 「Commit to main」ボタンをクリック
4. 上部の「Publish repository」をクリック
5. 以下を確認：
   - **Name**: `first-career-diagnosis`
   - **Description**: `ファーストキャリア診断システム`
   - **Keep this code private**のチェックを**外す**（公開する場合）
6. 「Publish Repository」をクリック

### ✅ 完了！

ブラウザで `https://github.com/あなたのユーザー名/first-career-diagnosis` にアクセスして確認できます。

---

## 🖥️ 方法B：コマンドライン（Gitに慣れている方向け）

### ステップ1：Gitのインストール確認

ターミナル（Mac）またはコマンドプロンプト（Windows）を開いて：

```bash
git --version
```

エラーが出る場合は [git-scm.com](https://git-scm.com) からインストールしてください。

### ステップ2：GitHubに新しいリポジトリを作成

1. [github.com](https://github.com) にログイン
2. 右上の「+」→「New repository」をクリック
3. 以下を入力：
   - **Repository name**: `first-career-diagnosis`
   - **Description**: `ファーストキャリア診断システム`
   - **Public** を選択
   - **Add a README file** のチェックは**外す**
4. 「Create repository」をクリック

### ステップ3：プロジェクトをアップロード

ターミナル/コマンドプロンプトで、プロジェクトフォルダに移動します：

**Windows の例：**
```bash
cd C:\Users\あなたの名前\Downloads\first-career-diagnosis
```

**Mac の例：**
```bash
cd ~/Downloads/first-career-diagnosis
```

次に以下のコマンドを順番に実行：

```bash
# 1. Gitリポジトリを初期化
git init

# 2. すべてのファイルを追加
git add .

# 3. 最初のコミット
git commit -m "Initial commit: ファーストキャリア診断システム"

# 4. メインブランチに変更（必要に応じて）
git branch -M main

# 5. GitHubリポジトリを追加（★ここは自分のユーザー名に変更★）
git remote add origin https://github.com/あなたのユーザー名/first-career-diagnosis.git

# 6. GitHubにプッシュ
git push -u origin main
```

### ⚠️ 認証エラーが出た場合

2021年以降、GitHubはパスワード認証を廃止しています。以下の方法で認証してください：

#### 方法1：Personal Access Token（推奨）

1. GitHub.com にログイン
2. 右上のプロフィール写真→「Settings」
3. 左側メニューの一番下「Developer settings」
4. 「Personal access tokens」→「Tokens (classic)」
5. 「Generate new token」→「Generate new token (classic)」
6. 以下を設定：
   - **Note**: `first-career-diagnosis-upload`
   - **Expiration**: `90 days`（お好みで）
   - **Select scopes**: `repo` にチェック
7. 「Generate token」をクリック
8. 表示されたトークンを**コピー**（二度と表示されません！）

`git push` のパスワード入力時に、このトークンを貼り付けてください。

#### 方法2：GitHub CLI（上級者向け）

```bash
# GitHub CLIをインストール（Macの場合）
brew install gh

# 認証
gh auth login

# プッシュ
git push -u origin main
```

---

## 🌐 方法C：ブラウザから直接アップロード（小規模の場合）

1. [github.com](https://github.com) にログイン
2. 右上の「+」→「New repository」をクリック
3. リポジトリを作成（上記と同じ手順）
4. 作成されたリポジトリページで「uploading an existing file」をクリック
5. プロジェクトフォルダの**すべてのファイルとフォルダ**をドラッグ＆ドロップ
   - ⚠️ **注意**: `node_modules` フォルダは除外してください（サイズが大きすぎます）
6. 「Commit changes」をクリック

---

## ✅ アップロード後の確認

GitHubリポジトリページで以下が表示されているか確認：

```
first-career-diagnosis/
├── app/
├── data/
├── lib/
├── types/
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.ts
├── README.md
└── ...
```

---

## 🚀 次のステップ：Vercelでデプロイ

GitHubにアップロードしたら、Vercelで公開できます：

### 1. Vercelにアクセス

[https://vercel.com](https://vercel.com) にアクセスして「Sign Up」

### 2. GitHubと連携

「Continue with GitHub」を選択

### 3. リポジトリをインポート

1. 「Import Project」をクリック
2. `first-career-diagnosis` リポジトリを選択
3. 「Import」をクリック

### 4. デプロイ設定

- **Framework Preset**: Next.js（自動検出されます）
- **Build Command**: `npm run build`（デフォルト）
- **Output Directory**: `.next`（デフォルト）

「Deploy」をクリック

### 5. 完了！

数分で公開URLが発行されます：
```
https://first-career-diagnosis.vercel.app
```

---

## 🆘 トラブルシューティング

### Q1: `git: command not found` と出る

**A:** Gitがインストールされていません。[git-scm.com](https://git-scm.com) からダウンロードしてインストールしてください。

### Q2: `Permission denied` エラーが出る

**A:** 認証が必要です。Personal Access Tokenを使用してください（上記参照）。

### Q3: `node_modules` フォルダをアップロードしてしまった

**A:** 削除して再度アップロードするか、`.gitignore` ファイルを確認してください（既に設定済みです）。

### Q4: GitHub Desktopで「This directory is not a Git repository」と出る

**A:** 「create a repository」をクリックして、新しいリポジトリとして初期化してください。

### Q5: Vercelデプロイで「Build failed」エラー

**A:** 以下を確認：
- `package.json` がルートディレクトリにあるか
- `npm install` がローカルで成功するか
- TypeScriptエラーがないか（`npm run build` で確認）

---

## 📞 サポート

追加の質問があれば、いつでもお気軽にお尋ねください！

- GitHub操作でわからないこと
- Vercelデプロイで困っていること
- エラーメッセージの解決方法

すべてサポートします！
