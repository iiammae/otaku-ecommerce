import React from 'react';
import { RarityBadge } from '@/components/ui/RarityBadge';
import { Rarity_Tier as RarityTier } from '@/types';
import Link from 'next/link';

const MOCK_COLLECTORS = [
  { username: '@NeonSamurai', avatar: '/images/avatar_1.png', collectionSize: 142, rarestId: RarityTier.SECRET, focus: 'Jujutsu Kaisen', postImg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAnLUthvEkLzIfAwgxfjDbl1CgGcG3Ti0h2hVFnAZlDm6BAIRmt8V0Ov2vc1ZDUSSAlV4nGsAAXOUV7RyZLH90yy8Ci1R2EFBky6t8fjRg2rJx9iZ6hFoU2LopGPbjgAuqz3h8FylQ6G_3LONeMW63dCUQbuE_TE5q87camOW6WVcNwpC7Od76HDz0D8ax-buGUTfnpdy9xmHyW7-95gZIxRAtcGrGNEsWZ8OEd88nVHfpD9C38L27j6SRbDG_McxIWiG5r-XSIVsI' },
  { username: '@CyberGirl_9', avatar: '/images/avatar_2.png', collectionSize: 89, rarestId: RarityTier.RARE, focus: 'Gunpla Master Grades', postImg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmcnB6dwXz1pfOAkA9cP6AwQSo3eVjEcBn-KUHBnw7DOe6DYA--axD76IyKwkc_a87vWEVbsGM5-2tllCaOdSqEaV3v7nLJEnwcbNFfKs7gnxgSGoFK-GSg-eZ_PYhlLksOyAffvsAEm5PGsc3VUTKK22c7ZLMsGr0vszRnWIE15sF_sdh11cAvCFPFb4rJI6Pe-sJiKjDzPAhO5QHjDsxAZCJxMSv2zd9Ur3whuoZ3oOA6Ybz3XWVazpXCt0DC106lPOpQTf5cRk' },
  { username: '@AnyaEnjoyer', avatar: 'https://static.myfigurecollection.net/upload/pictures/2020/07/20/2479532.jpeg', collectionSize: 42, rarestId: RarityTier.COMMON, focus: 'Nendoroids', postImg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKVhtUMfI1lDmeIbuDAoTvuvDJOUBHUJYY0f6cOugiIKhX-RbExyjYayz5ANizyDm7JpjdSmXtyUIMqW6aSLY1xSVWwTYUMOwcUFqB7wvFuv7RjEWUxbn-1oCBKxSB1ydBMIUaTrasUu_h8P7Skzrshu4Y66Co4VqIjDfnAoDQbbr6F_1UBuRSdIvQKLw_5lMpRzEh7WsxSjmku46cqu3zwQ2j5n5e5xjQ4hTUDaRKxzS39mZhd30SZQ3CpLkagwXJaQJAh8T-skE' },
  { username: '@BankaiCollector', avatar: '/images/avatar_1.png', collectionSize: 215, rarestId: RarityTier.SECRET, focus: 'Bleach Scales', postImg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD_eLKJhCPqGrs5w71923nete1B7OlJlOj0b79LGxt0UJrco-Hh_bH3aL2f7gPljWj8L0Sd6wdyc2ck3c0-llVDWK-Kxc2YZe6SQS4VktX358cSZvQWdNzaV2EEOKmRp2bEGWJKs0o2zlEQXz-6-secrG1YwbemVM6wuBbpX4i08tNbNS5jEAnet8IaSA4DQ80de7ucTpPo6Z9j_wBNQvCU0lHSezlhSxArWHgD6AKBoIW_jzCSs0Bu2oPCX491thR7tjriA3u6xFA' },
  { username: '@ShinjiGetIn', avatar: '/images/avatar_2.png', collectionSize: 11, rarestId: RarityTier.RARE, focus: 'Evangelion', postImg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUFdXlkSaiiK_s-6hMQ_nmXPHx6to0EViDW2JuEDA1AX4QPcbhrYVsaHj2keYIIDriRlye-ID9P_b67YLbw4RJMH6Y05KnYjY6MKo_XdDQGfSlTnsPGLR2WLfSZThvJ4ODLjZFgTuhGKHEXtH6REzuCllGbAfqGx7XxS48acEQfkYN9zRB7Q3rzW6jNrguhCRG2F9GNzJEMS-ytKvCmfFQfBhTPEnY5Dr-TtLtIqTLx5cvNXfr6EmR7O3rnbfe8f-OkyOpij69GtE' },
  { username: '@DemonSlayer_Fan', avatar: 'https://static.myfigurecollection.net/upload/pictures/2021/04/09/2712959.jpeg', collectionSize: 67, rarestId: RarityTier.RARE, focus: 'Demon Slayer', postImg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAnLUthvEkLzIfAwgxfjDbl1CgGcG3Ti0h2hVFnAZlDm6BAIRmt8V0Ov2vc1ZDUSSAlV4nGsAAXOUV7RyZLH90yy8Ci1R2EFBky6t8fjRg2rJx9iZ6hFoU2LopGPbjgAuqz3h8FylQ6G_3LONeMW63dCUQbuE_TE5q87camOW6WVcNwpC7Od76HDz0D8ax-buGUTfnpdy9xmHyW7-95gZIxRAtcGrGNEsWZ8OEd88nVHfpD9C38L27j6SRbDG_McxIWiG5r-XSIVsI' }
];

export const CollectorShowcaseSection: React.FC = () => {
  return (
    <section className="py-20 relative bg-black/20 mt-12 border-y border-white/5">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-text mb-2">THE LOOT ROOM</h2>
          <p className="font-body text-muted max-w-2xl mx-auto">See what elite collectors are pulling from blind boxes and adding to their shrines.</p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {MOCK_COLLECTORS.map((collector, i) => (
            <div key={i} className="glass-panel p-4 flex flex-col gap-4 hover:-translate-y-1 transition-transform group break-inside-avoid">
              
              <img src={collector.postImg} alt="Collection" className="w-full h-auto rounded-lg object-cover" />
              <div className="w-12 h-12 rounded-full border border-border bg-bg flex items-center justify-center overflow-hidden shrink-0 group-hover:border-primary transition-colors">
                 {collector.avatar ? (
                   <img src={collector.avatar} alt={collector.username} className="w-full h-full object-cover" />
                 ) : (
                   <span className="font-display font-black text-xs text-muted">{collector.username.slice(1,3).toUpperCase()}</span>
                 )}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h4 className="font-mono font-bold text-sm text-text truncate">{collector.username}</h4>
                </div>
                <div className="text-[10px] uppercase font-mono text-muted mb-3">Focus: {collector.focus}</div>
                
                <div className="flex items-center justify-between border-t border-border pt-3 mt-1">
                  <div className="font-mono text-xs">
                    <span className="text-white">{collector.collectionSize}</span> <span className="text-muted">Items</span>
                  </div>
                  <RarityBadge rarity={collector.rarestId} size="sm" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/register" className="inline-flex items-center gap-2 font-mono font-bold text-primary hover:text-white transition-colors border-b border-primary/30 hover:border-white pb-1">
            Create Your Loot Room →
          </Link>
        </div>

       </div>
    </section>
  );
};
