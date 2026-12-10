"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface DataTableSearchProps {
    initialValue?: string;
    placeholder?: string;
    debounceMs?: number;
    isLoading?: boolean;
    onDebouncedChange: (value: string) => void;
}

const DataTableSearch = ({
    initialValue = "",
    placeholder = "Search templates…",
    debounceMs = 700,
    isLoading,
    onDebouncedChange,
}: DataTableSearchProps) => {
    const [value, setValue] = useState(initialValue);
    const skipNextDebounceRef = useRef(false);

    useEffect(() => {
        if (skipNextDebounceRef.current) {
            skipNextDebounceRef.current = false;
            return;
        }

        const timer = setTimeout(() => {
            onDebouncedChange(value.trim());
        }, debounceMs);

        return () => clearTimeout(timer);
    }, [value, debounceMs, onDebouncedChange]);

    const handleClear = () => {
        skipNextDebounceRef.current = true;
        setValue("");
        onDebouncedChange("");
    };

    return (
        <div className="relative w-full md:max-w-lg">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
                value={value}
                onChange={(event) => setValue(event.target.value)}
                placeholder={placeholder}
                className="h-9 rounded-full bg-muted/30 pl-9 pr-9 text-xs"
                disabled={isLoading}
            />

            {value.length > 0 && (
                <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full text-muted-foreground hover:text-foreground"
                    onClick={handleClear}
                    aria-label="Clear search"
                    disabled={isLoading}
                >
                    <X className="size-3.5" />
                </Button>
            )}
        </div>
    );
};

export default DataTableSearch;
