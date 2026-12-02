# 鮨よねくら｜仙台 国分町 寿司 制作記録

2026-12-02 JST / Office codex-task-yonekura-site-20261202
窓口ハヤト、実作業Codex・カカシ。

依頼：店舗独立サイト制作、本番公開、GSC。追記：MEO/AIOを意識したテイスト。GBPの変更は依頼対象外。
制作手順と共通デザイン基準を全文読了。旧GBP文書名は不在、現行正本「運用ルール.md」2026-11-28/1を全文確認。投稿・順位計測の実行なし。

## 原本と判断
- Google検索の店舗パネルを直接確認。正式店名「鮨よねくら｜仙台 国分町 寿司」。所在地〒980-0822 宮城県仙台市青葉区立町１４−４ プラスワンビル 101。電話022-712-8508。CID11516706439513673614、Location15269271869805032383。Google英語名Sushi Yonekura。
- Google曜日別：月〜金17:30〜24:00、土17:30〜23:00、日休。公式 https://sushi-yonekura.com/ と一致。祝日休は公式より。
- https://sushi-yonekura.com/tenpo/ カウンター8席、座敷テーブル個室、広瀬通駅徒歩15分。全体席数・座敷定員は媒体で差があるため記載なし。
- https://sushi-yonekura.com/menu/ お品書き。選定10品の価格は店舗管理 https://tabelog.com/miyagi/A0401/A040101/4015391/dtlmenu/ と照合。いずれも税込。全商品は公式お品書きへリンク。
- https://sushi-yonekura.com/cource/ 広瀬7700円/7品、極9900円/8品、匠12100円/8品、各税込。2〜8名、前日まで予約、基本2時間。各コースの具体的な旬食材は固定しない。
- 予約URLはGoogleパネルに食べログ https://tabelog.com/miyagi/A0401/A040101/4015391/ と一休 https://restaurant.ikyu.com/154932/ を確認。
- https://www.instagram.com/sushiyonekura.0512/ 公式サイトおよびGoogleよりリンク照合。
- https://hitosara.com/0006041273/ 店舗所在地・電話等の照合。

## 掲載保留
一休/食べログは翌1時閉店、Google/公式は平日24時・土23時。サイトは規定によりGoogle優先。プロフィール自体の変更なし。
子ども同伴は一休不可・食べログ可で差があるため掲載なし。喫煙・総席数・座敷定員・専用駐車場・英語メニュー・英語接客・ハラル・ランチ・貸切は断定しない。料金の追加条件/キャンセル規定は予約先へ誘導。
口コミを店舗事実の根拠に使用しない。多言語原文の需要は未確認のため追加は日本語/英語まで。

## 写真
接続済Drive「MEO写真」内、鮨よねくら専用フォルダを直接開いて30点を確認。
https://drive.google.com/drive/folders/1QaRV9gxfDa_nWxd8OMPX7XksMRojF5fj
対象店舗の公式写真利用許可と提供フォルダに基づき7点を採用。共有設定は変更せず公開取得可を確認。全7画像を実見、料理/店内/入口を識別しローカルへ縮小。画像の内容は一例、銘柄や食材を常時提供とは断定しない。
- nigiri: 1WfL0I8ZPwAtzlMMWlGk6mIzA44uz_wfE
- counter: 1QhPbQJh9roKAh6JhdAua3eCUaRhkp7WW
- entrance: 1vtkK6-pIL0GkUN765bdXldq2xpvlt5GU
- room: 1H_jHYHKL5Mp57HVtaXdHwOe8bYj_S_v-
- sake: 1GUb_eSkCUBV1VDCzJwaCGQR8XIb_Zi15
- chawanmushi: 1tbyjvhNFSNHjrUiuDE4maoLO4II-4cjt
- anago: 1CusF63A_jC-pc2pWrvBmMtnTAU1bUrBC

## 既存サイト
GitHub sushi-yonekura-sendai は11月制作済みのため変更しない。今回は独立した sushi-yonekura-kokubuncho を新規作成。誤って既存リポジトリを再作成しようとした操作は既存判定で不成立。既存ファイルの更新なし。

## 実装
独立Next.js16.2.9/React19.2.7。静的出力。濃紺・生成り・金、写真7点、10品の例と会席3種、FAQ10件、英語案内、関連語日英各210。Restaurant/FAQPageのJSON-LD、canonical、OGP、robots、sitemap。API/DB/外部フォント依存なし。
