import React, { createContext, useContext, useState, useEffect } from 'react';
import type { BlindBox } from '@/lib/repositories/productRepository';
import { RarityTier } from '@/lib/enums/RarityTier';
import toast from 'react-hot-toast';

export interface VaultHistoryItem {
    id: string;
    title: string;
    time: string;
    identifier: string;
    rarity: string;
    color: string;
    bg: string;
    img: string;
    opacity?: string;
}

export interface VaultFigure {
    id: string | number;
    img: string;
    grayscale?: boolean;
    placeholder?: boolean | string;
    shadowHeight: string;
}

export interface VaultCollection {
    id: string | number;
    title: string;
    tier: string;
    value: string;
    colorClass: string;
    unlocked: number;
    total: number;
    figures: VaultFigure[];
}

interface VaultContextType {
    history: VaultHistoryItem[];
    collections: VaultCollection[];
    unopenedBoxes: BlindBox[];
    saveToVault: (box: BlindBox, rarity: RarityTier, revealedImageUrl?: string) => void;
    purchaseBoxes: (boxes: BlindBox[]) => void;
    consumeBox: (boxId: string) => void;
}

const VaultContext = createContext<VaultContextType | undefined>(undefined);

// Initial Mock Seed Data
const initialCollections: VaultCollection[] = [
    {
        id: 'jhk-1',
        title: 'Jujutsu Kaisen',
        tier: 'S-Tier Collection',
        value: '$4,280.00',
        colorClass: 'primary',
        unlocked: 24,
        total: 48,
        figures: [
            { id: 1, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJaije3thQXRFRg-bX-PkEfa3hNsyBNIXOUDhfndcwSCdlodQOfKmNX9GJyOWoFlMhMmxgbb_zul2KNfknLTNnfyBTpRi84cDa3o8wr9OEsEPPpnbk0Myp_pJiFg7f5AdoV-3kvgw6VuKcUKy4KDB8M4GzZp2-binknWIFXHin13fIvwQT9-3xFq6KyAZ44g8sRNPWblbHeNVts51BH6gBBeNUcKF9X4muTOraErQNIasNRF0YwhjTwt0EQWlxj26Kii4zAhYmYLg', shadowHeight: '80%' },
            { id: 2, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCZfsRSgpq1K6t-DNwVyVvEGJwycLISNADA2kf21ksAgDFvfA2wX2t0fXcfYOZQ2h-69XJbvQJ3nM_BdEYPcamCiSXmSh4r05dPPO7_JfwXvoQDRN8a3mu7sN3zTtm-SzjQ6rBxE3NntP_s49WOYSS1ZmVlN7_gtVflNHwHpqpoPm4owdL_YR5DWXC5Ic6Ob4cUvs3O1buxh01lScTmYYt8bs_iIg09kqQcnLvnPN47f-tlkPg1CHvSYJ8JijuJV_nm5AU51jiLUcM', shadowHeight: '90%' },
            { id: 3, placeholder: true, img: '', shadowHeight: '85%' },
            { id: 4, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQPVZvJXRqDo6OiSpHbPylQAyJLNnFx7UOSqtDaEw8emVo-AoN2oe7VpPApiSs9yscOdo2r9mcEY73mPWg4hQso_CQvZrJgh_tZqrTSqj_fL8B2XqiXURozCt_ck9Q1tb9AxcjcVQnSdQ75xH6znpASie_PreT4ORaCCiHlcVKJU6D5go-6jAdecyQlu5RqqRxCPmAHJ0EOnhfORbGzc1KY0CpEhuWByQO_biuwpfwLZGjdDG555kK-b6bIeKZjzi8ZRXFfAfDLtI', grayscale: true, shadowHeight: '75%' }
        ]
    },
    {
        id: 'ds-1',
        title: 'Demon Slayer',
        tier: 'A-Tier Collection',
        value: '$1,950.00',
        colorClass: 'accent',
        unlocked: 15,
        total: 32,
        figures: [
            { id: 5, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDsx-6f8EwLh9wyjYq8NEWxYZ5yY_fwhMyw3XHg7s3I3XpdVWKxEgtVVB_FODiXO8BIyemRLecjeyDVONt-q2HgbIONaylBo673zLtCQ0ALMp58lPAKlmtX4IlZ-zE_Uu5wAqMdDMPSx-5u6Bt5sDTrgjpz-IUd2uHY8jsqiPf-hiJ36btAw10-aEbKGN5TWT1wVpYSOdf1WuknVm8r971Y4-MYmWxiapZTo7np2paGRj0BEE4tqi62jyxO74BizjXraYWEdmXcTFI', shadowHeight: '85%' },
            { id: 6, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBsl7Qi5KsoStvFN5sFxJ1bCJ1xAvGLy4vJw8PJE20bJOOFet9XWeC5ePZ2tu2ewFrWzIK-b9IDJngzCy-ysaglKSx4IbmoVwMMRgfi1oo-HN4TR4lqaFet33J5yqxLQeEmajw9csGNoEgSmFTWph0shGHyzqH-DdWUy0o6BVO9Fa4EAovUeSwlj0KHr0CfPCSvr2FtZdbcN2Dk89JQPgyb293pNRqBXzFcDuhOv0OmudT_4jC82OSFnPPVyosgOxyoOd7Joc258hM', shadowHeight: '80%' },
            { id: 7, placeholder: 'lock', img: '', shadowHeight: '75%' }
        ]
    }
];

const initialHistory: VaultHistoryItem[] = [
    { id: '1', title: 'Ryomen Sukuna [Chase]', time: '2h ago', identifier: 'Vault #882', rarity: '5+ CHASE', color: 'text-yellow-400', bg: 'bg-yellow-400/20 border-yellow-400/30', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBS0b4UxmReLklptL5yqKldTdqkaK5LDI_0IekpYbA6klNCseyo018JH6BzZ20Zqf7z4ZZE6Y9lhw96WoHQdsCxHz2qRX545kaM7KXMe7_fqwlq0_MaGVNkfzruCiKuNWsTJCKQh7FiiYpXGmlMF4dLZuec8cponxBrOBlUvIMKjo510QgPlzYzgYmAMyQhXl4RVV0Omup5WugB8yrKVhVK9msFs0qpmAFmCbL6knfeuJHNtoY3fdsYsdMbTtEqQBNjq9g_qodQHOM' },
    { id: '2', title: 'Tanjiro Kamado', time: '5h ago', identifier: 'Vault #881', rarity: 'RARE', color: 'text-primary', bg: 'bg-primary/20 border-primary/30', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUuaomAq-8fdsqwXr5qvDO3ctlFMlNA_-LG8jHz7ZsS5J4TUP6cmBeMvLnNySfI7qYZ9JigBKL8sk_7hIYw0jSe5Jf9oIA93ZMN3cizuiewWm3KgL-qc1cXwRos05iM3qn38yZOQK5sZjHQ-M0zA1NP6vu4ATrDj_BbLh_07cIH77CSaFhpvKUeJUcTtDvLwT00YcTPtxIRYEBH5V4KAdQiM_F3okrk84xs8-T6538vXxpEjI22Ug47nSDjHcceQ9nmQSdiivMMPQ' },
];

export const VaultProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [collections, setCollections] = useState<VaultCollection[]>(initialCollections);
    const [history, setHistory] = useState<VaultHistoryItem[]>(initialHistory);
    const [unopenedBoxes, setUnopenedBoxes] = useState<BlindBox[]>([]);

    useEffect(() => {
        const savedCollections = localStorage.getItem('otakubox_collections');
        if (savedCollections) {
            try { setCollections(JSON.parse(savedCollections)); } catch {}
        }
        
        const savedHistory = localStorage.getItem('otakubox_history');
        if (savedHistory) {
            try { setHistory(JSON.parse(savedHistory)); } catch {}
        }

        const savedUnopened = localStorage.getItem('otakubox_unopened');
        if (savedUnopened) {
            try { setUnopenedBoxes(JSON.parse(savedUnopened)); } catch {}
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('otakubox_collections', JSON.stringify(collections));
    }, [collections]);

    useEffect(() => {
        localStorage.setItem('otakubox_history', JSON.stringify(history));
    }, [history]);

    useEffect(() => {
        localStorage.setItem('otakubox_unopened', JSON.stringify(unopenedBoxes));
    }, [unopenedBoxes]);

    const saveToVault = (box: BlindBox, rarity: RarityTier, revealedImageUrl?: string) => {
        const imageToSave = revealedImageUrl || box.boxImageUrl;

        const newItem: VaultHistoryItem = {
            id: Date.now().toString(),
            title: `${box.seriesName} Variant`,
            time: 'Just now',
            identifier: `Vault #${Math.floor(Math.random() * 900) + 100}`,
            rarity: rarity === RarityTier.SECRET ? '5+ CHASE' : rarity === RarityTier.RARE ? 'RARE' : 'COMMON',
            color: rarity === RarityTier.SECRET ? 'text-yellow-400' : rarity === RarityTier.RARE ? 'text-primary' : 'text-muted',
            bg: rarity === RarityTier.SECRET ? 'bg-yellow-400/20 border-yellow-400/30' : rarity === RarityTier.RARE ? 'bg-primary/20 border-primary/30' : 'bg-white/10 border-white/20',
            img: imageToSave
        };

        setHistory(prev => [newItem, ...prev]);

        // Add to collection
        setCollections(prev => {
            const updated = [...prev];
            // Find existing series or add to recent
            const existingColIdx = updated.findIndex(c => box.seriesName.toLowerCase().includes(c.title.toLowerCase()));
            
            const newFig = {
                id: Date.now(),
                img: imageToSave,
                shadowHeight: '80%',
                grayscale: rarity === RarityTier.COMMON
            };

            if (existingColIdx !== -1) {
                // Prepend to figures, removing last if at 4
                let updatedFigs = [newFig, ...updated[existingColIdx].figures.filter(f => !f.placeholder)];
                if (updatedFigs.length > 4) updatedFigs = updatedFigs.slice(0, 4);
                
                // Keep the placeholder locks logic for remaining slots up to 4
                while(updatedFigs.length < 4){
                    updatedFigs.push({id: `ph-${Date.now()}-${updatedFigs.length}`, img: '', placeholder: 'lock', shadowHeight: '75%'});
                }

                const updatedCol = {
                    ...updated[existingColIdx],
                    unlocked: updated[existingColIdx].unlocked + 1,
                    figures: updatedFigs
                };
                
                // Remove from current pos, move to top
                updated.splice(existingColIdx, 1);
                updated.unshift(updatedCol);
                
            } else {
                // Create a completely new Series Collection instead of 'Recent Drops'
                const emptyPlaceholders = [
                    { id: `ph1-${Date.now()}`, img: '', placeholder: 'lock', shadowHeight: '75%' },
                    { id: `ph2-${Date.now()}`, img: '', placeholder: 'lock', shadowHeight: '75%' },
                    { id: `ph3-${Date.now()}`, img: '', placeholder: 'lock', shadowHeight: '75%' }
                ];
                
                updated.unshift({
                    id: `col-${box.id}-${Date.now()}`,
                    title: box.seriesName,
                    tier: rarity === RarityTier.SECRET ? 'S-Tier Collection' : rarity === RarityTier.RARE ? 'A-Tier Collection' : 'Base Collection',
                    value: rarity === RarityTier.SECRET ? '$$$$' : rarity === RarityTier.RARE ? '$$$' : '$$',
                    colorClass: 'primary',
                    unlocked: 1,
                    total: 8,
                    figures: [newFig, ...emptyPlaceholders]
                });
            }

            return updated;
        });

        toast.success(`Successfully added ${box.seriesName} to Vault!`, {
            style: {
                background: '#060e20',
                color: '#fff',
                border: '1px solid rgba(83, 221, 252, 0.3)',
                boxShadow: '0 0 20px rgba(83, 221, 252, 0.2)'
            },
            iconTheme: {
                primary: '#53ddfc',
                secondary: '#060e20',
            },
        });
    };

    const purchaseBoxes = (boxes: BlindBox[]) => {
        setUnopenedBoxes(prev => {
            const boxesWithIds = boxes.map(b => ({
                ...b,
                id: b.id + '-' + Date.now() + Math.random().toString(36).substring(7)
            }));
            return [...prev, ...boxesWithIds];
        });
    };

    const consumeBox = (boxId: string) => {
        setUnopenedBoxes(prev => prev.filter(b => b.id !== boxId));
    };

    return (
        <VaultContext.Provider value={{ history, collections, unopenedBoxes, saveToVault, purchaseBoxes, consumeBox }}>
            {children}
        </VaultContext.Provider>
    );
};

export const useVault = () => {
    const context = useContext(VaultContext);
    if (context === undefined) {
        throw new Error('useVault must be used within a VaultProvider');
    }
    return context;
};
