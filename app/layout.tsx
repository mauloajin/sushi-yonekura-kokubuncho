import "./google-name.css";
import type { Metadata } from 'next';
import { site,name } from './data';
import './globals.css';
const originalMetadata: Metadata = {
 metadataBase:new URL(site), title:name, verification:{google:'ayHXvvh7MAYyEd0yabm5xYrI98qeN_1bfcLkvUPkbrM'},
 description:'仙台・国分町周辺、青葉区立町の鮨よねくら。旬の握り、煮穴子の炙り、海鮮茶碗蒸しと宮城・東北の地酒。カウンター・座敷個室、コース、営業時間、予約・アクセスを日英でご案内。',
 alternates:{canonical:site+'/'}, robots:{index:true,follow:true},
 openGraph:{type:'website',locale:'ja_JP',title:name,url:site+'/',description:'国分町のほど近く、立町で愉しむ鮨と地酒。料理・席・ご予約のご案内。',siteName:name,images:[{url:'/images/nigiri.jpg',width:1600,height:1257,alt:'鮨よねくらの握り寿司'}]},
 twitter:{card:'summary_large_image',title:name,images:['/images/nigiri.jpg']}
};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="ja" translate="no"><body>{children}</body></html>}

export const metadata = {...originalMetadata, title:"鮨よねくら｜仙台 国分町 寿司", openGraph:{...originalMetadata.openGraph,title:"鮨よねくら｜仙台 国分町 寿司"},twitter:{...originalMetadata.twitter,title:"鮨よねくら｜仙台 国分町 寿司"}};
