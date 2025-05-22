import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import HymnsModule from '../HymnsModule';

interface Hymn {
    id: number;
    title: string;
    tune: string;
    song: string[];
}

interface HymnsContextType {
    hymns: Hymn[];
    searchResults: string[];
    searchQuery: string;
    setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
}

const HymnsContext = createContext<HymnsContextType>({
    hymns: [],
    searchResults: [],
    searchQuery: '',
    setSearchQuery: () => { },
});

export const HymnsProvider = ({ children }: { children: ReactNode }) => {
    const [hymns, setHymns] = useState<Hymn[]>(HymnsModule);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState<string[]>(HymnsModule.map(hymn => hymn.title));

    useEffect(() => {
        if (searchQuery) {
            setSearchResults(
                hymns.map(hymn => hymn.title).filter(value =>
                    value.toLowerCase().includes(searchQuery.toLowerCase())
                )
            );
        } else {
            setSearchResults(hymns.map(hymn => hymn.title));
        }
    }, [searchQuery, hymns]);

    return (
        <HymnsContext.Provider value={{ hymns, searchResults, searchQuery, setSearchQuery }}>
            {children}
        </HymnsContext.Provider>
    );
};

export const useHymns = () => {
    const context = useContext(HymnsContext);
    if (!context) {
        throw new Error('useHymns must be used within a HymnsProvider');
    }
    return context;
};
