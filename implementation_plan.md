# スプラトゥーン3 マルチブキルーレット Web アプリ

## 概要

スプラ3のプライベートマッチ・ナワバリバトル向けに、1〜4人分のブキをルーレット演出付きで一斉抽選できるWebアプリを単一HTMLファイルで実装します。

---

## ルールチェック設定について

> [!IMPORTANT]
> ルール①②③はそれぞれ **チェックボックスで有効/無効を切り替え可能** にします。  
> デフォルトはすべてON（有効）にします。

---

## 武器データ構成

Inkipedia（公式Wiki）のデータをもとに、**173種すべてのウェポンキット**をルーレット対象とします。  
（スプラシューター・テンタテックスプラシューターなど、同ベースの別キットも個別ブキとして扱います）

> [!NOTE]
> ルール②「種別被りなし」は **ブキ種（シューター/ローラー/チャージャー等）** での判定とします。  
> つまり、スプラシューターとテンタテックスプラシューターは「同じシューター種」とみなします。

### ブキ種別（10カテゴリ）

| 種別 | 日本語名 | 長射程? |
|------|---------|---------|
| Shooter | シューター | 一部（Jet Squelcher、Splattershot Pro、.96 Gal等） |
| Blaster | ブラスター | 一部（Range Blaster、Rapid Blaster Pro等） |
| Roller | ローラー | × |
| Brush | フデ | × |
| Charger | チャージャー | ✅ すべて（Classic Squiffer以外） |
| Slosher | スロッシャー | × |
| Splatling | スピナー | ✅ 一部（Heavy Splatling、Hydra Splatling等） |
| Dualie | マニューバー | × |
| Brella | シェルター | × |
| Stringer | ストリンガー | 一部 |
| Splatana | ワイパー | × |

### 長射程ブキ定義（ルール③対象）— ユーザー設定可能

> [!IMPORTANT]
> **長射程ブキの分類はユーザーが自由に編集できる設定画面を用意します。**  
> デフォルト設定として下記をプリセットとして用意しますが、各ブキ個別にON/OFFを切り替え可能です。

**デフォルト「長射程」プリセット：**

- **チャージャー全般**：Splat Charger系, Splatterscope系, E-liter 4K系, Bamboozler 14系, Goo Tuber系, Snipewriter 5系  
  ※ Classic Squiffer / New Squiffer は射程短めのため **デフォルト除外**
- **スピナー（大型）**：Heavy Splatling系, Hydra Splatling系, Ballpoint Splatling系  
  ※ Mini Splatling, Nautilus, Heavy Edit は **デフォルト除外**
- **シューター（長射程寄り）**：Jet Squelcher系, Splattershot Pro系, .96 Gal系
- **ブラスター（長射程）**：Range Blaster系, Rapid Blaster Pro系
- ※ REEF-LUX 450 は **デフォルト除外**

**設定UI：**
- ルール③のセクション内に「長射程ブキを編集」ボタン
- クリックでブキ一覧モーダルを展開
- ブキ種別でフィルタリング可能
- 各ブキにトグルスイッチ（長射程ON/OFF）
- 「デフォルトに戻す」ボタン

---

## 画面構成

```
┌─────────────────────────────────────────┐
│  🦑 スプラ3 ブキルーレット              │
├─────────────────────────────────────────┤
│  参加人数: [1人] [2人] [3人] [4人]      │
│                                         │
│  ルール設定:                             │
│  ☑ ルール①: 個人被りなし               │
│  ☑ ルール②: 種別被りなし               │
│  ☑ ルール③: 長射程制限（最大1人）      │
│                                         │
│  ┌────────┐ ┌────────┐ ...             │
│  │ P1     │ │ P2     │                 │
│  │ ~~~~   │ │ ~~~~   │ (ルーレット中) │
│  │ スプラ │ │ ローラー│ (結果表示)     │
│  │ シュー │ │        │                 │
│  └────────┘ └────────┘                 │
│                                         │
│       [🎰 ルーレットを回す！]           │
└─────────────────────────────────────────┘
```

---

## 実装詳細

### ルーレット演出

1. ボタン押下で全プレイヤーカード同時に高速スクロール開始
2. 約2〜3秒間、ブキ名がダダダッとランダム表示
3. 各プレイヤーが **時差をつけて** 順番に停止（演出感アップ）
4. 結果確定時にカードがパリン！と輝くエフェクト＋サウンド的なビジュアル

### 抽選ロジック（擬似コード）

```
function drawForAllPlayers(players, enabledRules) {
  // ルール③: 長射程の上限カウント
  let longRangeUsedCount = 0;

  for (player of players) {
    let candidates = ALL_WEAPONS;

    if (enabledRules.rule1) {
      // ルール①: 前回と同じブキを除外
      candidates = candidates.filter(w => w.id !== player.lastWeapon?.id);
    }
    if (enabledRules.rule2) {
      // ルール②: 前回と同じ種別を除外
      candidates = candidates.filter(w => w.type !== player.lastWeapon?.type);
    }
    if (enabledRules.rule3) {
      // ルール③: 長射程が既に1人いたら長射程を除外
      if (longRangeUsedCount >= 1) {
        candidates = candidates.filter(w => !w.isLongRange);
      }
    }

    // フォールバック: 候補が0になったらルールを段階的に緩和
    if (candidates.length === 0) candidates = ALL_WEAPONS;

    const chosen = randomPick(candidates);
    player.result = chosen;

    if (chosen.isLongRange) longRangeUsedCount++;
  }
}
```

> [!IMPORTANT]
> **ルール③のフォールバック**: 全ルールを適用した結果、候補が0になる状況（例: 1人プレイで長射程ルールとの組み合わせ）は理論的に起きないため、基本フォールバックはルール①②の緩和時のみ対応します。

---

## デザイン

- **カラーパレット**: スプラトゥーンらしいネオングリーン/イエロー/ピンクをベースにしたダークモード
- **フォント**: Google Fonts「M PLUS Rounded 1c」（日本語対応・丸みのあるポップ体）
- **アニメーション**: CSS keyframes でルーレット文字のスクロール演出
- **プレイヤーカード**: ガラスモーフィズム風デザイン、結果確定時にキラキラ光るエフェクト
- **ブキアイコン**: 各ブキ種別に合わせた絵文字アイコンを使用（🔫🎨🏹⚔️🪣等）

---

## ファイル構成

単一ファイル `index.html` に HTML/CSS/JS をすべて統合。

### [NEW] [index.html](file:///c:/Projects/スプラトゥーン3武器ルーレット/index.html)

- ブキデータ（65種）、ルーレットロジック、UI すべてを1ファイルで実装

---

## 検証計画

### 動作確認

- [ ] 1〜4人切り替えでカードが正しく表示される
- [ ] ルーレットボタン押下でアニメーション開始
- [ ] 各プレイヤーが時差停止する
- [ ] ルール①: 2回以上連続抽選で同じブキが出ないことを確認
- [ ] ルール②: 同種別が連続しないことを確認  
- [ ] ルール③: 長射程が複数選ばれないことを確認
- [ ] 各ルールのON/OFF切り替えが正しく機能する
- [ ] 候補が0になるエッジケースでクラッシュしない
