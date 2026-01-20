# プロジェクトディレクトリ構成

## 概要

本ドキュメントでは、TypeScript Reactプロジェクトの推奨ディレクトリ構成と各ディレクトリの役割について説明します。
この構成は、スケーラブルで保守しやすいアプリケーション開発を目的としています。

## プロジェクト構成の基本原則

### 1. フィーチャー駆動設計

- `/src/features/` ディレクトリに機能ごとにモジュール化
- 各フィーチャーは独立して管理され、以下の構造を持つ：
  - `api/` - API通信ロジック（React Query hooks）
  - `components/` - UIコンポーネント
  - `hooks/` - カスタムフック
  - `model/` - 型定義とビジネスロジック
  - `utils/` - ユーティリティ関数

### 2. コンポーネントの階層化

- `components/shadcn/ui/` - shadcn/uiの基本コンポーネント
- `components/ui/` - アプリ固有のUIコンポーネント
- `components/layout/` - レイアウト関連コンポーネント

### 3. 関心の分離

- ビジネスロジックは `/features/` に集約
- UIコンポーネントは `/components/` に集約
- グローバルな設定は `/app/` に集約

## ルートディレクトリ構成

```
project-root/
├── docs/                   # ドキュメント
│   └── DIRECTORY_STRUCTURE.md # 本ドキュメント
│
├── public/                 # 静的ファイル
│   └── favicon.ico        # アプリケーションアイコン
│
├── src/                    # ソースコード
│   ├── apis/              # API基盤
│   ├── app/               # アプリケーション設定
│   ├── assets/            # アセットファイル
│   ├── components/        # UIコンポーネント
│   ├── contexts/          # Reactコンテキスト
│   ├── features/          # 機能モジュール
│   ├── hooks/             # グローバルフック
│   ├── lib/               # ユーティリティライブラリ
│   ├── pages/             # ページコンポーネント
│   ├── styles/            # グローバルスタイル
│   ├── types/             # 型定義
│   ├── App.tsx            # メインアプリケーション
│   ├── index.css          # グローバルCSS
│   └── main.tsx           # エントリーポイント
│
├── .env                   # 環境変数
├── .gitignore            # Git除外設定
├── components.json       # shadcn/ui設定 (aliases.components: "@/components/shadcn")
├── eslint.config.js      # ESLint設定
├── index.html            # HTMLテンプレート
├── package.json          # パッケージ設定
├── postcss.config.js     # PostCSS設定
├── README.md             # プロジェクト概要
├── tailwind.config.js    # Tailwind CSS設定
├── tsconfig.json         # TypeScript設定
└── vite.config.ts        # Vite設定
```

## src/ディレクトリの詳細構成

### /src/apis/

**役割:** API通信の基盤設定とインスタンス管理

```
apis/
└── (API基盤ファイル)
```

### /src/app/

**役割:** アプリケーションのグローバル設定と初期化

```
app/
├── providers/     # Contextプロバイダー（ThemeProvider等）
├── security/      # セキュリティ関連設定（RequireAuth等）
├── store/         # 状態管理（Zustand等）
└── routes.tsx     # ルーティング設定
```

### /src/components/

**役割:** 再利用可能なUIコンポーネント群

```
components/
├── ui/                  # shadcn/uiコンポーネント
│
├── custom/                      # アプリ固有のUIコンポーネント
│
└── layout/                  # レイアウトコンポーネント

```

### /src/features/

**役割:** 機能ごとにモジュール化されたビジネスロジック

```
features/
├── auth/              # 認証機能
│   ├── api/          # 認証関連API
│   ├── components/   # ログインフォーム、登録フォーム等
│   ├── hooks/        # useAuth, usePermissions等
│   ├── model/        # 認証状態管理、ユーザーモデル
│   ├── types/        # 認証関連の型定義
│   └── utils/        # トークン管理等
│
└── users/             # ユーザー管理機能
    ├── api/          # ユーザーCRUD API
    ├── components/   # ユーザープロフィール、設定UI
    ├── hooks/        # useUser, useUserList等
    ├── model/        # ユーザーモデル、型定義
    └── utils/        # ユーザー関連ユーティリティ

```

### /src/contexts/

**役割:** Reactコンテキストによるグローバル状態管理

```
contexts/
└── AuthContext.tsx         # 認証状態とユーザー情報

```

### /src/pages/

**役割:** ルーティングに対応するページコンポーネント

```
pages/
├── auth/
│   └── Login.tsx        # ログインページ
├── calendar/
└── error/
    ├── NotFound.tsx     # 404エラーページ
    └── ServerError.tsx  # 500エラーページ
```

## 新機能追加時のディレクトリ作成ガイドライン

### 1. 新しいフィーチャーを追加する場合

`/src/features/[機能名]/` に以下の構造でディレクトリを作成：

```
features/[機能名]/
├── api/              # API通信ロジック
│   ├── use[機能名]Query.ts
│   ├── useCreate[機能名]Mutation.ts
│   ├── useUpdate[機能名]Mutation.ts
│   └── useDelete[機能名]Mutation.ts
├── components/       # UI コンポーネント
│   ├── [機能名]List.tsx
│   ├── [機能名]Item.tsx
│   └── [機能名]Form.tsx
├── hooks/           # カスタムフック
│   └── use[機能名].ts
├── model/           # ビジネスロジックと型
│   └── types.ts
├── utils/           # ユーティリティ関数
│   └── [機能名]Utils.ts
└── index.ts         # エクスポート定義
```

### 2. 新しいUIコンポーネントを追加する場合

- **shadcn/uiコンポーネント**: `/src/components/shadcn/ui/` (自動配置)
- **アプリ固有のコンポーネント**: `/src/components/ui/`
- **レイアウト関連**: `/src/components/layout/`

### 3. 命名規則

- **ディレクトリ名**: kebab-case（例: `user-profile`）
- **コンポーネントファイル**: PascalCase（例: `UserProfile.tsx`）
- **フック**: camelCase with use prefix（例: `useUserProfile.ts`）
- **API フック**: use[操作][リソース][Query/Mutation]（例: `useCreateUserMutation.ts`）
- **型定義ファイル**: `types.ts` または `[機能名].types.ts`
- **ユーティリティ**: camelCase（例: `formatDate.ts`）

### 4. インデックスファイルの活用

各ディレクトリには `index.ts` を配置し、公開するモジュールをエクスポート：

```typescript
// features/users/index.ts
export * from "./api";
export * from "./components";
export * from "./hooks";
export * from "./model";
```

## ベストプラクティス

### 1. 単一責任の原則

- 各モジュール/コンポーネントは1つの明確な責任を持つ
- 複雑なコンポーネントは小さな部品に分割

### 2. 依存関係の管理

- フィーチャー間の直接的な依存は避ける
- 共通ロジックは `/src/lib/` または `/src/utils/` に配置

### 3. 型安全性の確保

- すべてのAPIレスポンスとプロパティに型定義を追加
- `/src/types/` にグローバルな型定義を配置

### 4. コンポーネントの再利用性

- UIロジックとビジネスロジックを分離
- プレゼンテーショナルコンポーネントとコンテナコンポーネントのパターンを活用

### 5. テスト可能な構造

- 純粋関数として実装可能な処理は `/utils/` に配置
- モック可能なインターフェースを意識した設計

## shadcn/ui設定

`components.json`の推奨設定：

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "default",
  "rsc": false,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.js",
    "css": "src/index.css",
    "baseColor": "slate",
    "cssVariables": true
  },
  "aliases": {
    "components": "@/components/shadcn",
    "utils": "@/lib/utils"
  }
}
```

この設定により、`npx shadcn-ui@latest add button`を実行すると、コンポーネントは`/src/components/shadcn/ui/`に配置されます。

## その他の重要ディレクトリ

### /src/hooks/

**役割:** グローバルなカスタムフック

```
hooks/
├── useDebounce.ts      # デバウンス処理
├── useLocalStorage.ts  # LocalStorage操作
├── usePagination.ts    # ページネーション
└── useMediaQuery.ts    # レスポンシブ判定
```

### /src/lib/

**役割:** 外部ライブラリの設定とラッパー

```
lib/
├── axios/              # Axios設定
├── react-query/        # React Query設定
└── i18n/              # 多言語対応設定
```

### /src/utils/

**役割:** 汎用ユーティリティ関数

```
utils/
├── constants.ts        # 定数定義
├── formatters.ts       # フォーマット関数
├── validators.ts       # バリデーション関数
└── helpers.ts          # その他ヘルパー関数
```

### /src/types/

**役割:** グローバル型定義

```
types/
├── api.types.ts        # API関連の型
├── common.types.ts     # 共通型定義
└── global.d.ts         # グローバル型宣言
```

## まとめ

このディレクトリ構成は、以下の利点を提供します：

1. **スケーラビリティ**: フィーチャーベースの構成により、機能追加が容易
2. **保守性**: 明確な責任分離により、コードの理解と修正が簡単
3. **再利用性**: コンポーネントとロジックの適切な配置により、再利用が促進
4. **チーム開発**: 一貫した構造により、チームメンバー間での理解が容易
5. **型安全性**: TypeScriptの活用により、実行時エラーを削減

新しい機能を追加する際は、この構成規則に従うことで、プロジェクト全体の一貫性を保ちながら開発を進めることができます。
