"use client";

import { FilterTagItemType, ShowreelCardProps, showreels } from "@/constants/showreel";
import { useRouter, useSearchParams } from "next/navigation";
import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";

interface FilterContextType {
  tags: string[];
  setTags: (tags: string[]) => void;
  list: ShowreelCardProps[];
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
        allTagMap.set(tag, {
          name: tag,
        });
      });
    });

    return Array.from(allTagMap.values());
  }, [showreels]);

  const list = useMemo(() => {
    // 1. 无标签时直接返回原列表
    if (tags.length === 0) {
      return showreels;
    }
  
    // 2. 根据标签筛选列表
    const filtered: ShowreelCardProps[] = showreels.filter((item) => 
      tags.every((tag) => item.tags.includes(tag))
    );
    
    // 3. 稳定的排序逻辑：large 在前，small 在后（补充相等返回值）
    return filtered.toSorted((a, b) => {
      if (a.size === 'large' && b.size === 'small') return -1;
      if (a.size === 'small' && b.size === 'large') return 1;
      return 0;
    });
  }, [tags, showreels]);

  return (
    <FilterContext.Provider value={{ tags, setTags: updateTags, list, allTags }}>
      {children}
    </FilterContext.Provider>
  );
}
