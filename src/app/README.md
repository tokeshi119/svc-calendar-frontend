# /src/app ディレクトリ

アプリケーションのグローバル設定と初期化を管理するディレクトリです。

## 構成

- `providers/` - Contextプロバイダー（Theme、Auth、QueryClient等）
- `security/` - セキュリティ関連（認証ガード、アクセス制御等）
- `store/` - グローバル状態管理（Zustand等）
- `routes.tsx` - ルーティング設定

ビジネスロジックは `/features/`、UIコンポーネントは `/components/` に配置してください。
