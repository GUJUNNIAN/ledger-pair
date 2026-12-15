globalThis.Pair = (() => {
  function parse(text, label) {
    const map = new Map()
    if (text.length > 100000) throw Error(label + ' is too long')
    for (const [i, line] of text.split(/\r?\n/).entries()) {
      if (!line.trim()) continue
      const parts = line.split(/[,\t]/).map((x) => x.trim())
      const [ref, currency, amount] = parts
      if (
        parts.length !== 3 ||
        !/^[A-Za-z0-9][\w.-]{0,39}$/.test(ref) ||
        !/^(USD|EUR|CNY|GBP)$/.test(currency) ||
        !/^-?\d{1,10}(?:\.\d{1,2})?$/.test(amount)
      )
        throw Error(label + ' · Check line ' + (i + 1) + ' (reference, USD/EUR/CNY/GBP, amount)')
      const [major, minor = ''] = amount.replace('-', '').split('.')
      const cents =
        (Number(major) * 100 + Number(minor.padEnd(2, '0'))) * (amount.startsWith('-') ? -1 : 1)
      if (!map.has(ref)) map.set(ref, [])
      map.get(ref).push({ currency, cents })
    }
    return map
  }
  function compare(a, b) {
    const left = parse(a, 'Statement'),
      right = parse(b, 'Ledger')
    return [...new Set([...left.keys(), ...right.keys()])].map((ref) => {
      const s = left.get(ref) || [],
        l = right.get(ref) || []
      const status =
        s.length > 1 || l.length > 1
          ? 'Duplicate'
          : !l.length
            ? 'Missing in ledger'
            : !s.length
              ? 'Ledger only'
              : s[0].currency !== l[0].currency
                ? 'Currency differs'
                : s[0].cents !== l[0].cents
                  ? 'Amount differs'
                  : 'Matched'
      return { ref, s, l, status }
    })
  }
  return { parse, compare }
})()
