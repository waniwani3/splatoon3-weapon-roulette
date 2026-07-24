/**
 * スプラトゥーン3 武器画像ID対応表
 *
 * ikaclo.jp/3/weapons/ の武器IDと画像ファイル名（weapon_XXX.png）の対応表。
 * 全173ブキを収録。
 *
 * 使い方:
 *   const info = WEAPON_IMAGE_MAP["weapon_236"];
 *   // => { name: "スプラシューター", category: "シューター", isLongRange: false }
 *
 * isLongRange フラグの基準:
 *   - チャージャー: スクイックリンα/β を除く全種
 *   - スピナー: ハイドラント系・クーゲルシュライバー系・バレルスピナー系・オーダースピナーレプリカ
 *   - ストリンガー: トライストリンガー系・オーダーストリンガーレプリカ
 *   - シューター: .96ガロン系・ジェットスイーパー系・プライムシューター系
 *   - ブラスター: ロングブラスター系・Rブラスターエリート系
 */
const WEAPON_IMAGE_MAP = {
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // ストリンガー (9ブキ)
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  "weapon_231": { name: "トライストリンガー",           category: "ストリンガー", isLongRange: true  },
  "weapon_284": { name: "LACT-450",                     category: "ストリンガー", isLongRange: false },
  "weapon_330": { name: "トライストリンガーコラボ",     category: "ストリンガー", isLongRange: true  },
  "weapon_336": { name: "LACT-450デコ",                 category: "ストリンガー", isLongRange: false },
  "weapon_346": { name: "オーダーストリンガー レプリカ",category: "ストリンガー", isLongRange: true  },
  "weapon_364": { name: "フルイドV",                    category: "ストリンガー", isLongRange: false },
  "weapon_365": { name: "フルイドVカスタム",            category: "ストリンガー", isLongRange: false },
  "weapon_387": { name: "LACT-450MILK",                 category: "ストリンガー", isLongRange: false },
  "weapon_402": { name: "トライストリンガー燈",         category: "ストリンガー", isLongRange: true  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // チャージャー (19ブキ)
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  "weapon_232": { name: "リッター4K",                   category: "チャージャー", isLongRange: true  },
  "weapon_243": { name: "スプラチャージャー",           category: "チャージャー", isLongRange: true  },
  "weapon_263": { name: "14式竹筒銃・甲",               category: "チャージャー", isLongRange: true  },
  "weapon_264": { name: "スクイックリンα",             category: "チャージャー", isLongRange: false },
  "weapon_265": { name: "ソイチューバー",               category: "チャージャー", isLongRange: true  },
  "weapon_282": { name: "スプラスコープ",               category: "チャージャー", isLongRange: true  },
  "weapon_283": { name: "4Kスコープ",                   category: "チャージャー", isLongRange: true  },
  "weapon_288": { name: "R-PEN/5H",                     category: "チャージャー", isLongRange: true  },
  "weapon_303": { name: "スプラチャージャーコラボ",     category: "チャージャー", isLongRange: true  },
  "weapon_304": { name: "スプラスコープコラボ",         category: "チャージャー", isLongRange: true  },
  "weapon_325": { name: "ソイチューバーカスタム",       category: "チャージャー", isLongRange: true  },
  "weapon_332": { name: "R-PEN/5B",                     category: "チャージャー", isLongRange: true  },
  "weapon_345": { name: "オーダーチャージャー レプリカ",category: "チャージャー", isLongRange: true  },
  "weapon_356": { name: "スクイックリンβ",             category: "チャージャー", isLongRange: false },
  "weapon_361": { name: "リッター4Kカスタム",           category: "チャージャー", isLongRange: true  },
  "weapon_362": { name: "4Kスコープカスタム",           category: "チャージャー", isLongRange: true  },
  "weapon_368": { name: "14式竹筒銃・乙",               category: "チャージャー", isLongRange: true  },
  "weapon_381": { name: "スプラチャージャーFRST",       category: "チャージャー", isLongRange: true  },
  "weapon_382": { name: "スプラスコープFRST",           category: "チャージャー", isLongRange: true  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // ローラー (14ブキ)
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  "weapon_233": { name: "ダイナモローラー",             category: "ローラー",     isLongRange: false },
  "weapon_245": { name: "スプラローラー",               category: "ローラー",     isLongRange: false },
  "weapon_259": { name: "ヴァリアブルローラー",         category: "ローラー",     isLongRange: false },
  "weapon_260": { name: "カーボンローラー",             category: "ローラー",     isLongRange: false },
  "weapon_287": { name: "ワイドローラー",               category: "ローラー",     isLongRange: false },
  "weapon_297": { name: "カーボンローラーデコ",         category: "ローラー",     isLongRange: false },
  "weapon_299": { name: "スプラローラーコラボ",         category: "ローラー",     isLongRange: false },
  "weapon_321": { name: "ワイドローラーコラボ",         category: "ローラー",     isLongRange: false },
  "weapon_331": { name: "ダイナモローラーテスラ",       category: "ローラー",     isLongRange: false },
  "weapon_344": { name: "オーダーローラー レプリカ",    category: "ローラー",     isLongRange: false },
  "weapon_358": { name: "ヴァリアブルローラーフォイル", category: "ローラー",     isLongRange: false },
  "weapon_375": { name: "カーボンローラーANGL",         category: "ローラー",     isLongRange: false },
  "weapon_399": { name: "ワイドローラー惑",             category: "ローラー",     isLongRange: false },
  "weapon_403": { name: "ダイナモローラー冥",           category: "ローラー",     isLongRange: false },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // ブラスター (17ブキ)
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  "weapon_234": { name: "ロングブラスター",             category: "ブラスター",   isLongRange: true  },
  "weapon_239": { name: "ホットブラスター",             category: "ブラスター",   isLongRange: false },
  "weapon_244": { name: "クラッシュブラスター",         category: "ブラスター",   isLongRange: false },
  "weapon_256": { name: "Rブラスターエリート",          category: "ブラスター",   isLongRange: true  },
  "weapon_257": { name: "ノヴァブラスター",             category: "ブラスター",   isLongRange: false },
  "weapon_258": { name: "ラピッドブラスター",           category: "ブラスター",   isLongRange: false },
  "weapon_294": { name: "ノヴァブラスターネオ",         category: "ブラスター",   isLongRange: false },
  "weapon_302": { name: "クラッシュブラスターネオ",     category: "ブラスター",   isLongRange: false },
  "weapon_306": { name: "ラピッドブラスターデコ",       category: "ブラスター",   isLongRange: false },
  "weapon_311": { name: "S-BLAST92",                    category: "ブラスター",   isLongRange: false },
  "weapon_314": { name: "Rブラスターエリートデコ",      category: "ブラスター",   isLongRange: true  },
  "weapon_337": { name: "S-BLAST91",                    category: "ブラスター",   isLongRange: false },
  "weapon_340": { name: "ホットブラスターカスタム",     category: "ブラスター",   isLongRange: false },
  "weapon_349": { name: "オーダーブラスター レプリカ",  category: "ブラスター",   isLongRange: false },
  "weapon_371": { name: "ロングブラスターカスタム",     category: "ブラスター",   isLongRange: true  },
  "weapon_383": { name: "RブラスターエリートWNTR",      category: "ブラスター",   isLongRange: true  },
  "weapon_390": { name: "ホットブラスター艶",           category: "ブラスター",   isLongRange: false },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // スロッシャー (15ブキ)
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  "weapon_235": { name: "スクリュースロッシャー",       category: "スロッシャー", isLongRange: false },
  "weapon_266": { name: "エクスプロッシャー",           category: "スロッシャー", isLongRange: false },
  "weapon_267": { name: "オーバーフロッシャー",         category: "スロッシャー", isLongRange: false },
  "weapon_268": { name: "バケットスロッシャー",         category: "スロッシャー", isLongRange: false },
  "weapon_269": { name: "ヒッセン",                     category: "スロッシャー", isLongRange: false },
  "weapon_290": { name: "バケットスロッシャーデコ",     category: "スロッシャー", isLongRange: false },
  "weapon_309": { name: "ヒッセン・ヒュー",             category: "スロッシャー", isLongRange: false },
  "weapon_322": { name: "モップリン",                   category: "スロッシャー", isLongRange: false },
  "weapon_327": { name: "オーバーフロッシャーデコ",     category: "スロッシャー", isLongRange: false },
  "weapon_329": { name: "スクリュースロッシャーネオ",   category: "スロッシャー", isLongRange: false },
  "weapon_348": { name: "オーダースロッシャー レプリカ",category: "スロッシャー", isLongRange: false },
  "weapon_357": { name: "モップリンD",                  category: "スロッシャー", isLongRange: false },
  "weapon_363": { name: "エクスプロッシャーカスタム",   category: "スロッシャー", isLongRange: false },
  "weapon_378": { name: "ヒッセンASH",                  category: "スロッシャー", isLongRange: false },
  "weapon_393": { name: "モップリン角",                 category: "スロッシャー", isLongRange: false },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // シューター (39ブキ)
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  "weapon_236": { name: "スプラシューター",             category: "シューター",   isLongRange: false },
  "weapon_238": { name: ".96ガロン",                    category: "シューター",   isLongRange: true  },
  "weapon_240": { name: "シャープマーカー",             category: "シューター",   isLongRange: false },
  "weapon_246": { name: "わかばシューター",             category: "シューター",   isLongRange: false },
  "weapon_247": { name: ".52ガロン",                    category: "シューター",   isLongRange: false },
  "weapon_248": { name: "H3リールガン",                 category: "シューター",   isLongRange: false },
  "weapon_249": { name: "L3リールガン",                 category: "シューター",   isLongRange: false },
  "weapon_250": { name: "N-ZAP85",                      category: "シューター",   isLongRange: false },
  "weapon_251": { name: "ジェットスイーパー",           category: "シューター",   isLongRange: true  },
  "weapon_252": { name: "プライムシューター",           category: "シューター",   isLongRange: true  },
  "weapon_253": { name: "プロモデラーMG",               category: "シューター",   isLongRange: false },
  "weapon_254": { name: "ボールドマーカー",             category: "シューター",   isLongRange: false },
  "weapon_255": { name: "ボトルガイザー",               category: "シューター",   isLongRange: false },
  "weapon_285": { name: "ヒーローシューター レプリカ",  category: "シューター",   isLongRange: false },
  "weapon_286": { name: "スペースシューター",           category: "シューター",   isLongRange: false },
  "weapon_289": { name: "プロモデラーRG",               category: "シューター",   isLongRange: false },
  "weapon_293": { name: "プライムシューターコラボ",     category: "シューター",   isLongRange: true  },
  "weapon_296": { name: "もみじシューター",             category: "シューター",   isLongRange: false },
  "weapon_298": { name: "スプラシューターコラボ",       category: "シューター",   isLongRange: false },
  "weapon_300": { name: ".96ガロンデコ",                category: "シューター",   isLongRange: true  },
  "weapon_301": { name: "N-ZAP89",                      category: "シューター",   isLongRange: false },
  "weapon_305": { name: "L3リールガンD",                category: "シューター",   isLongRange: false },
  "weapon_307": { name: "シャープマーカーネオ",         category: "シューター",   isLongRange: false },
  "weapon_308": { name: "ジェットスイーパーカスタム",   category: "シューター",   isLongRange: true  },
  "weapon_310": { name: "ボールドマーカーネオ",         category: "シューター",   isLongRange: false },
  "weapon_313": { name: "H3リールガンD",                category: "シューター",   isLongRange: false },
  "weapon_317": { name: "スペースシューターコラボ",     category: "シューター",   isLongRange: false },
  "weapon_333": { name: "ボトルガイザーフォイル",       category: "シューター",   isLongRange: false },
  "weapon_343": { name: "オーダーシューター レプリカ",  category: "シューター",   isLongRange: false },
  "weapon_352": { name: "オクタシューター レプリカ",    category: "シューター",   isLongRange: false },
  "weapon_354": { name: ".52ガロンデコ",                category: "シューター",   isLongRange: false },
  "weapon_374": { name: "シャープマーカーGECK",         category: "シューター",   isLongRange: false },
  "weapon_380": { name: "プライムシューターFRZN",       category: "シューター",   isLongRange: true  },
  "weapon_384": { name: "ジェットスイーパーCOBR",       category: "シューター",   isLongRange: true  },
  "weapon_386": { name: "H3リールガンSNAK",             category: "シューター",   isLongRange: false },
  "weapon_389": { name: "スプラシューター煌",           category: "シューター",   isLongRange: false },
  "weapon_391": { name: "プロモデラー彩",               category: "シューター",   isLongRange: false },
  "weapon_392": { name: ".96ガロン爪",                  category: "シューター",   isLongRange: true  },
  "weapon_400": { name: "L3リールガン箔",               category: "シューター",   isLongRange: false },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // スピナー (15ブキ)
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  "weapon_237": { name: "ハイドラント",                 category: "スピナー",     isLongRange: true  },
  "weapon_270": { name: "クーゲルシュライバー",         category: "スピナー",     isLongRange: true  },
  "weapon_271": { name: "スプラスピナー",               category: "スピナー",     isLongRange: false },
  "weapon_272": { name: "ノーチラス47",                 category: "スピナー",     isLongRange: false },
  "weapon_273": { name: "バレルスピナー",               category: "スピナー",     isLongRange: true  },
  "weapon_295": { name: "スプラスピナーコラボ",         category: "スピナー",     isLongRange: false },
  "weapon_320": { name: "バレルスピナーデコ",           category: "スピナー",     isLongRange: true  },
  "weapon_323": { name: "イグザミナー",                 category: "スピナー",     isLongRange: false },
  "weapon_328": { name: "クーゲルシュライバー・ヒュー", category: "スピナー",     isLongRange: true  },
  "weapon_351": { name: "オーダースピナー レプリカ",    category: "スピナー",     isLongRange: true  },
  "weapon_359": { name: "ノーチラス79",                 category: "スピナー",     isLongRange: false },
  "weapon_370": { name: "イグザミナー・ヒュー",         category: "スピナー",     isLongRange: false },
  "weapon_373": { name: "ハイドラントカスタム",         category: "スピナー",     isLongRange: true  },
  "weapon_385": { name: "スプラスピナーPYTN",           category: "スピナー",     isLongRange: false },
  "weapon_396": { name: "ハイドラント圧",               category: "スピナー",     isLongRange: true  },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // シェルター (11ブキ)
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  "weapon_241": { name: "スパイガジェット",             category: "シェルター",   isLongRange: false },
  "weapon_278": { name: "キャンピングシェルター",       category: "シェルター",   isLongRange: false },
  "weapon_279": { name: "パラシェルター",               category: "シェルター",   isLongRange: false },
  "weapon_316": { name: "キャンピングシェルターソレーラ",category:"シェルター",   isLongRange: false },
  "weapon_326": { name: "パラシェルターソレーラ",       category: "シェルター",   isLongRange: false },
  "weapon_334": { name: "スパイガジェットソレーラ",     category: "シェルター",   isLongRange: false },
  "weapon_342": { name: "オーダーパラシェルター レプリカ",category:"シェルター",  isLongRange: false },
  "weapon_353": { name: "24式張替傘・甲",               category: "シェルター",   isLongRange: false },
  "weapon_369": { name: "24式張替傘・乙",               category: "シェルター",   isLongRange: false },
  "weapon_388": { name: "キャンピングシェルターCREM",   category: "シェルター",   isLongRange: false },
  "weapon_397": { name: "スパイガジェット繚",           category: "シェルター",   isLongRange: false },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // フデ (9ブキ)
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  "weapon_261": { name: "パブロ",                       category: "フデ",         isLongRange: false },
  "weapon_262": { name: "ホクサイ",                     category: "フデ",         isLongRange: false },
  "weapon_291": { name: "パブロ・ヒュー",               category: "フデ",         isLongRange: false },
  "weapon_312": { name: "フィンセント",                 category: "フデ",         isLongRange: false },
  "weapon_324": { name: "ホクサイ・ヒュー",             category: "フデ",         isLongRange: false },
  "weapon_335": { name: "フィンセント・ヒュー",         category: "フデ",         isLongRange: false },
  "weapon_350": { name: "オーダーブラシ レプリカ",      category: "フデ",         isLongRange: false },
  "weapon_377": { name: "フィンセントBRNZ",             category: "フデ",         isLongRange: false },
  "weapon_401": { name: "ホクサイ彗",                   category: "フデ",         isLongRange: false },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // マニューバー (16ブキ)
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  "weapon_242": { name: "ケルビン525",                  category: "マニューバー", isLongRange: false },
  "weapon_274": { name: "クアッドホッパーブラック",     category: "マニューバー", isLongRange: false },
  "weapon_275": { name: "スパッタリー",                 category: "マニューバー", isLongRange: false },
  "weapon_276": { name: "スプラマニューバー",           category: "マニューバー", isLongRange: false },
  "weapon_277": { name: "デュアルスイーパー",           category: "マニューバー", isLongRange: false },
  "weapon_292": { name: "スパッタリー・ヒュー",         category: "マニューバー", isLongRange: false },
  "weapon_315": { name: "クアッドホッパーホワイト",     category: "マニューバー", isLongRange: false },
  "weapon_319": { name: "デュアルスイーパーカスタム",   category: "マニューバー", isLongRange: false },
  "weapon_339": { name: "スプラマニューバーコラボ",     category: "マニューバー", isLongRange: false },
  "weapon_341": { name: "オーダーマニューバー レプリカ",category: "マニューバー", isLongRange: false },
  "weapon_355": { name: "ガエンFF",                     category: "マニューバー", isLongRange: false },
  "weapon_360": { name: "ケルビン525デコ",              category: "マニューバー", isLongRange: false },
  "weapon_372": { name: "ガエンFFカスタム",             category: "マニューバー", isLongRange: false },
  "weapon_376": { name: "スパッタリーOWL",              category: "マニューバー", isLongRange: false },
  "weapon_394": { name: "デュアルスイーパー蹄",         category: "マニューバー", isLongRange: false },
  "weapon_398": { name: "スプラマニューバー耀",         category: "マニューバー", isLongRange: false },

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // ワイパー (9ブキ)
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  "weapon_280": { name: "ドライブワイパー",             category: "ワイパー",     isLongRange: false },
  "weapon_281": { name: "ジムワイパー",                 category: "ワイパー",     isLongRange: false },
  "weapon_318": { name: "ドライブワイパーデコ",         category: "ワイパー",     isLongRange: false },
  "weapon_338": { name: "ジムワイパー・ヒュー",         category: "ワイパー",     isLongRange: false },
  "weapon_347": { name: "オーダーワイパー レプリカ",    category: "ワイパー",     isLongRange: false },
  "weapon_366": { name: "デンタルワイパーミント",       category: "ワイパー",     isLongRange: false },
  "weapon_367": { name: "デンタルワイパースミ",         category: "ワイパー",     isLongRange: false },
  "weapon_379": { name: "ドライブワイパーRUST",         category: "ワイパー",     isLongRange: false },
  "weapon_395": { name: "ジムワイパー封",               category: "ワイパー",     isLongRange: false },
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ユーティリティ関数
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

/**
 * weapon_XXX キーから武器情報を取得する
 * @param {string} key  例: "weapon_236"
 * @returns {{ name: string, category: string, isLongRange: boolean } | null}
 */
function getWeaponInfo(key) {
  return WEAPON_IMAGE_MAP[key] ?? null;
}

/**
 * 画像ファイル名から武器情報を取得する
 * @param {string} filename  例: "weapon_236.png"
 * @returns {{ name: string, category: string, isLongRange: boolean } | null}
 */
function getWeaponInfoByFilename(filename) {
  const key = filename.replace(".png", "");
  return getWeaponInfo(key);
}

/**
 * カテゴリでフィルターした武器リストを返す
 * @param {string} category  例: "シューター"
 * @returns {Array<{ key: string, name: string, category: string, isLongRange: boolean }>}
 */
function getWeaponsByCategory(category) {
  return Object.entries(WEAPON_IMAGE_MAP)
    .filter(([, w]) => w.category === category)
    .map(([key, w]) => ({ key, ...w }));
}

/**
 * WEAPON_IMAGE_MAP を weapons_data.json 互換の配列形式に変換する
 * (index.html の WEAPON_DATA として使用可能)
 * @returns {Array}
 */
function toWeaponDataArray() {
  return Object.entries(WEAPON_IMAGE_MAP).map(([key, w]) => ({
    id: key,          // "weapon_236"
    name: w.name,
    type: w.category,
    isLongRange: w.isLongRange,
    imageFile: `images/${key}.png`,
  }));
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ブキ総数の確認ログ (開発用)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
if (typeof console !== "undefined") {
  const total = Object.keys(WEAPON_IMAGE_MAP).length;
  const byCategory = {};
  Object.values(WEAPON_IMAGE_MAP).forEach(({ category }) => {
    byCategory[category] = (byCategory[category] ?? 0) + 1;
  });
  console.log(`[app.js] ブキ総数: ${total}`, byCategory);
}
