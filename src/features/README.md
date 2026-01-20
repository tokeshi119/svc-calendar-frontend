# features/

このディレクトリは、アプリケーションの
**ビジネスロジックを機能単位で分離するための場所**。

## 原則
- 1 feature = 1 domain
- feature 同士は直接依存しない
- 他 feature の内部ファイルを import しない

## 構成
各 feature は以下を基本とする：

- api/        API通信・Query/Mutation
- components/ feature 専用UI
- hooks/      feature 専用フック
- model/      型・ドメインロジック
- utils/      feature 内ユーティリティ

## やってはいけないこと
- components/ui を直接書く
- app/ や他 feature の state を直接操作する
- feature 間で utils を共有する

## 迷ったら
- UIが汎用 → components/
- UIがこの機能専用 → features/*/components
- ロジックが複数 feature に跨る → lib/
