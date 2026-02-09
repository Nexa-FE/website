"use client";

import { FilterTagItemType, ShowreelCardProps, showreels } from "@/constants/showreel";
import { useRouter, useSearchParams } from "next/navigation";
import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";

interface FilterContextType {
  tags: string[];
  setTags: (tags: string[]) => void;
  list: ShowreelCardProps[];
  displayTags: FilterTagItemType[];
  allTags: FilterTagItemType[];
}

const FilterContext = createContext<FilterContextType | undefined>(undefined);

export const useFilterContext = () => {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error("useFilterContext must be used within a FilterProvider");
  }
  return context;
};

export function FilterProvider({ children } : { children: ReactNode })  {
  const [tags, setTags] = useState<string[]>([]);
  const router = useRouter();

  const searchParams = useSearchParams();
  const tag = searchParams.get('tag');

  useEffect(() => {
    if (tag) {
      const arr = tag.split(',');
      setTags(arr);
    } else {
      setTags([]);
    }
  }, [tag]);

  const updateTags = (tags: string[]) => {
    setTags(tags);
    const pathParams = tags.length > 0 ? `?tag=${tags.join(',')}` : '';
    router.push(`/filter${pathParams}`);
  }

  const allTags = useMemo(() => {
    const allTagMap = new Map<string, FilterTagItemType>();
    showreels.forEach((item) => {
      item.tags.forEach((tag) => {
        if (allTagMap.has(tag)) {
          const existing = allTagMap.get(tag)!;
          allTagMap.set(tag, {
            name: tag,
            count: existing.count + 1,
          });
        } else {
          allTagMap.set(tag, {
            name: tag,
            count: 1,
          });
        }
      });
    });

    return Array.from(allTagMap.values());
  }, [showreels]);

  const { displayTags, list } = useMemo(() => {
    if (tags.length === 0) {
      return {
        displayTags: allTags,
        list: showreels,
      };
    }

    const list = showreels.filter((item) => tags.every((tag) => item.tags.includes(tag)));

    const allTagMap = new Map<string, FilterTagItemType>();
    list.forEach((item) => {
      item.tags.forEach((tag) => {
        if (allTagMap.has(tag)) {
          const existing = allTagMap.get(tag)!;
          allTagMap.set(tag, {
            name: tag,
            count: existing.count + 1,
          });
        } else {
          allTagMap.set(tag, {
            name: tag,
            count: 1,
          });
        }
      });
    });

    return {
      displayTags: Array.from(allTagMap.values()),
      list,
    };
  }, [allTags, tags, showreels]);

  return (
    <FilterContext.Provider value={{ tags, setTags: updateTags, list, displayTags, allTags }}>
      {children}
    </FilterContext.Provider>
  );
}
