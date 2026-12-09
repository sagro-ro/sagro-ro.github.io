export type EnquiryType = 'instalare' | 'service';

export const site = {
  name: 'Sagro',
  legalName: 'Special AgroService S.R.L.',
  registration: ['RO 43835854', 'J16/629/2021'] as const,
  phoneDisplay: '+40 762 910 030',
  phoneHref: 'tel:+40762910030',
  email: 'contact@sagro.ro',
  emailHref: 'mailto:contact@sagro.ro',
  address: 'Strada Prelungirea Calea București nr. 144C, comuna Pielești, județul Dolj',
  projectDisclaimer:
    'Localități cu implementări Sagro. Marcajele grupează implementările pe județe.',
} as const;
