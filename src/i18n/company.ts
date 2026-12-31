interface Company {
  legalName: string;
  cnpj?: string;
  email?: string;
  phone?: string;
  links: { label: string; url: string }[];
}

export const upworkUrl = 'https://www.upwork.com/freelancers/~0117b575c541c57dda';

export const telephoneUrl = (phone: string) => `tel:${phone.replace(/[^+\d]/g, '')}`;

/** Company details shown in the footer. Missing values are left out of the page. */
export const company: Company = {
  legalName: 'WAS Desenvolvimento e Consultoria em Tecnologia LTDA',
  cnpj: '68.457.024/0001-08',
  email: 'willian_rm_@hotmail.com',
  phone: '+55 41 98828-2215',
  links: [
    { label: 'Upwork', url: upworkUrl },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/willian-almeida-da-silva-3a74a375/' },
    { label: 'GitHub', url: 'https://github.com/was16' },
  ],
};
