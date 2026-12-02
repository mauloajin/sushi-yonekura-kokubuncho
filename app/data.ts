export const site = 'https://sushi-yonekura-kokubuncho.vercel.app';
export const name = "鮨よねくら｜仙台 国分町 寿司";
export const address = '宮城県仙台市青葉区立町１４−４ プラスワンビル 101';
export const phone = '022-712-8508';
export const map = 'https://www.google.com/maps?cid=11516706439513673614';
export const booking = 'https://tabelog.com/miyagi/A0401/A040101/4015391/';
export const courses = [
  {name:'広瀬',en:'Hirose',price:7700,detail:'料理七品'},
  {name:'極',en:'Kiwami',price:9900,detail:'料理八品'},
  {name:'匠',en:'Takumi',price:12100,detail:'料理八品'},
];
export const dishes = [
  ['梅（上にぎり六貫）','Ume · Six pieces of nigiri','2,800'],
  ['桐（上にぎり八貫・巻物・玉子）','Kiri · Eight nigiri, roll and egg','4,400'],
  ['桜（おまかせにぎり十貫・玉子）','Sakura · Ten chef-selected nigiri and egg','5,500'],
  ['お刺身 盛り合わせ（一人前）','Seasonal sashimi assortment · Per person','2,750〜'],
  ['海鮮茶碗蒸し','Seafood chawanmushi · Steamed egg custard','990'],
  ['海鮮茶碗蒸し（小）','Small seafood chawanmushi','660'],
  ['煮穴子の炙り','Seared simmered conger eel','1,210'],
  ['あなご天ぷら','Conger eel tempura','1,320'],
  ['海老天ぷら（三本）','Shrimp tempura · Three pieces','1,320'],
  ['天ぷら盛り合わせ','Assorted tempura','1,650'],
];
export const faq = [
 ['お店はどこにありますか？','仙台市青葉区立町１４−４ プラスワンビル 101です。国分町から晩翠通りを越えた立町にあり、青い暖簾が目印です。'],
 ['営業時間と定休日を教えてください。','月〜金は17:30〜24:00、土曜は17:30〜23:00です。日曜・祝日は定休日です。臨時営業・休業は来店前に店舗へご確認ください。'],
 ['予約はどこからできますか？','電話022-712-8508、食べログまたは一休レストランの店舗ページからご予約いただけます。空席や予約条件は各予約先でご確認ください。'],
 ['どのような料理がありますか？','握り寿司、刺身盛り合わせ、煮穴子の炙り、海鮮茶碗蒸し、天ぷらなどをご用意しています。季節や仕入れにより内容が変わります。'],
 ['コースはいくらですか？','会席コースは広瀬7,700円、極9,900円、匠12,100円（いずれも税込）です。2〜8名様、前日までの予約制です。お席のご利用は基本2時間です。'],
 ['カウンターや個室はありますか？','一枚板のカウンター席と、座敷テーブルの個室があります。ご希望の席と利用人数は予約時にご相談ください。'],
 ['最寄り駅からの行き方は？','地下鉄の広瀬通駅から徒歩15分です。晩翠通りから西側の路地へ入り、立町の店舗へお越しください。徒歩時間は経路により変わります。'],
 ['Where is Sushi Yonekura?','Sushi Yonekura is at Plus One Building 101, 14-4 Tachimachi, Aoba-ku, Sendai, Miyagi 980-0822, Japan, near the Kokubuncho dining district.'],
 ['How do I make a reservation?','Call +81-22-712-8508 or use the restaurant’s Tabelog or Ikyu page. Check the selected booking plan for availability, booking conditions and cancellation terms.'],
 ['What are the opening hours?','Monday to Friday: 17:30–24:00. Saturday: 17:30–23:00. Closed on Sundays and Japanese public holidays. Please check with the restaurant for occasional schedule changes.'],
];
const areasJa=['仙台','仙台市','宮城','宮城県','青葉区','仙台市青葉区','立町','仙台立町','国分町周辺','国分町','晩翠通り周辺','広瀬通駅周辺','勾当台公園駅周辺','大町西公園駅周辺','青葉通一番町駅周辺'];
const topicsJa=["鮨よねくら｜仙台 国分町 寿司",'寿司','鮨','握り寿司','刺身','海鮮料理','日本料理','寿司と日本酒','地酒','煮穴子の炙り','海鮮茶碗蒸し','寿司のコース','寿司の電話予約','寿司店へのアクセス'];
export const keywordsJa=areasJa.flatMap(a=>topicsJa.map(t=>`${a}の${t}`));
const areasEn=['Sendai','Sendai City','Miyagi','Miyagi Prefecture','Aoba Ward','Aoba-ku Sendai','Tachimachi','Tachimachi Sendai','Kokubuncho area','Kokubuncho','Bansui-dori area','Hirose-dori Station area','Kotodai-koen Station area','Omachi Nishi-koen Station area','Aoba-dori Ichibancho Station area'];
const topicsEn=['Sushi Yonekura','sushi restaurant','nigiri sushi','sashimi','Japanese cuisine','seafood restaurant','sushi and sake','local sake','seared conger eel','seafood chawanmushi','sushi course','restaurant reservations','restaurant opening hours','restaurant directions'];
export const keywordsEn=areasEn.flatMap(a=>topicsEn.map(t=>`${t} in ${a}`));
