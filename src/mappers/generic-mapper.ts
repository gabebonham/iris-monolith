const isPrimitiveOrDate = (value: unknown): boolean =>
    value === null ||
    value instanceof Date ||
    ['string', 'number', 'boolean', 'bigint', 'undefined'].includes(typeof value);

export function mapGeneric<Tfrom extends object, Tto>(from?: Tfrom | null): Tto | null {
    if (!from) return null;

    try {
        const mapped: Record<string, unknown> = {};

        for (const [key, value] of Object.entries(from)) {
            if (!isPrimitiveOrDate(value)) continue;
            mapped[toCamelCase(key)] = value;
        }
        return mapped as Tto;
    } catch (e: unknown) {
        const message = e instanceof Error ? e.message : 'Mapping error';
        console.log(message);
        return null;
    }
}

function toCamelCase(str: string): string {
    return str
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-zA-Z0-9]+(.)/g, (_, chr) => chr.toUpperCase())
        .replace(/^[A-Z]/, (chr) => chr.toLowerCase());
}