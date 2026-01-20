# components/

再利用可能な UI コンポーネント置き場。

## 区分
- ui/       shadcn/ui ベースの汎用コンポーネント
- custom/   アプリ固有だが再利用可能
- layout/   ページ構造・ナビゲーション

## 判断基準
- 他 feature からも使う → components/
- 1 feature 専用 → features/*/components

## 禁止事項
- API通信・状態管理を持たせない
- ビジネスロジックを含めない
