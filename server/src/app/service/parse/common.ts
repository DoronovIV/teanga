export function transformStringTo(prop?: string[]): string {
    if (!prop) {
        return JSON.stringify([]);
    }

    return JSON.stringify(prop);
}

export function transformStringFrom(prop: string): string[] {
    return JSON.parse(prop);
}

export function transformBooleanTo(prop?: boolean): number {
    if (!prop) {
        return 0;
    }

    return +prop;
}

export function transformBooleanFrom(prop: number): boolean {
    return prop === 1;
}
