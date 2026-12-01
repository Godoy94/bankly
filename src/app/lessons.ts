export interface LessonData {
  heading: string;
  what: string;
  why: string;
  usage: string;
  code: string;
}

export const LESSONS: LessonData[] = [
  {
    heading: 'Lição 1: BEM + Sass',
    what: 'convenção de nomes de classes CSS (Bloco, Elemento, Modificador).',
    why: 'estilos previsíveis, sem um CSS quebrando o outro.',
    usage:
      'no cabeçalho, onde header é o bloco, header__logo é um elemento e header__link--active é um modificador.',
    code: `<header class="header">
    <span class="header__logo">Bankly</span>
    <a class="header__link header__link--active">Extrato</a>
  </header>
  
  .header {
    &__logo { font-weight: 700; }
  
    &__link {
      opacity: 0.7;
  
      &--active { opacity: 1; }
    }
  }`,
  },
  {
    heading: 'Lição 2: Observable + async pipe',
    what: 'Observable é um fluxo de dados que só executa quando alguém se inscreve. O async pipe se inscreve e cancela sozinho.',
    why: 'buscar dados de uma API sem subscribe manual e sem vazamento de memória.',
    usage:
      'no extrato: o serviço devolve um Observable e o template usa "transactions$ | async".',
    code: `// transaction-api.ts
  getAll(): Observable<Transaction[]> {
    return this.http.get<Transaction[]>('/api/transactions.json');
  }
  
  // statement.ts
  transactions$ = this.api.getAll();
  
  // statement.html
  @if (transactions$ | async; as transactions) { ... }`,
  },
  {
    heading: 'Lição 3: Smart e Dumb components',
    what: 'o smart busca os dados e decide o que mostrar. O dumb só recebe dados por input() e desenha na tela.',
    why: 'separar responsabilidades, reaproveitar telas e testar sem HTTP.',
    usage: 'o Statement é o smart e o TransactionRow é o dumb.',
    code: `// statement.html (smart)
  @for (t of transactions; track t.id) {
    <app-transaction-row [transaction]="t" />
  }
  
  // transaction-row.ts (dumb)
  transaction = input.required<Transaction>();`,
  },
  {
    heading: 'Lição 4: busca com RxJS (debounceTime e switchMap)',
    what: 'Operadores do RxJS encadeados com pipe() para transformar o fluxo de teclas digitadas em requisições controladas.',
    why: 'Sem debounceTime, cada tecla dispararia uma requisição. Sem switchMap, uma resposta antiga e lenta poderia sobrescrever a mais recente. É um problema clássico de autocomplete.',
    usage: 'O FormControl da busca emite valueChanges a cada tecla. O pipe espera 300 ms de pausa, ignora valores repetidos, carrega tudo no início com startWith e cancela a requisição anterior com switchMap. O async pipe exibe o resultado.',
    code: `transactions$ = this.search.valueChanges.pipe(
    debounceTime(300),
    distinctUntilChanged(),
    startWith(''),
    switchMap((term) => this.api.getAll(term)),
  );`,
  },
  {
    heading: 'Lição 5: estado com BehaviorSubject e combineLatest',
    what: 'Um store (serviço singleton) guarda o filtro escolhido num BehaviorSubject, e o combineLatest junta esse filtro com a busca num único fluxo.',
    why: 'O estado fica num lugar só. Qualquer componente lê e muda o filtro sem se conhecerem, e a tela se recalcula sozinha, sem código manual de atualização. Isso evita bugs de telas dessincronizadas.',
    usage: 'Os botões chamam setFilter(), que faz next() no BehaviorSubject. O combineLatest emite de novo a cada mudança de busca ou de filtro, o switchMap busca e filtra, e o async pipe redesenha a lista. O saldo vem de reduce sobre a lista filtrada.',
    code: `private filterSubject = new BehaviorSubject<TypeFilter>('all');
filter$ = this.filterSubject.asObservable();

transactions$ = combineLatest([this.term$, this.store.filter$]).pipe(
  switchMap(([term, filter]) =>
    this.api.getAll(term).pipe(
      map((list) => filter === 'all' ? list : list.filter((t) => t.type === filter)),
    ),
  ),
);`,
  },
  {
    heading: 'Lição 6: interceptors HTTP (token e erros)',
    what: 'Funções que ficam no meio de toda requisição HTTP. Uma anexa o token de autenticação na ida, e a outra trata erros na volta.',
    why: 'Autenticação e tratamento de erro são preocupações transversais. Num banco, repetir isso em cada serviço gera falha de segurança e código duplicado. No interceptor fica num lugar só.',
    usage: 'O authInterceptor clona a requisição com o header Authorization. O errorInterceptor usa catchError, traduz o status HTTP numa mensagem e relança o erro com throwError. Os dois são registrados em provideHttpClient(withInterceptors([...])).',
    code: `export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authReq = req.clone({
    setHeaders: { Authorization: 'Bearer token-de-exemplo-bankly' },
  });
  return next(authReq);
};

provideHttpClient(withInterceptors([authInterceptor, errorInterceptor]))`,
  },
  {
    heading: 'Lição 7: rotas com lazy loading e guard',
    what: 'O Router do Angular troca a tela exibida conforme a URL. Com loadComponent, cada tela vira um pacote separado, e o guard decide se a rota pode abrir.',
    why: 'Num banco com dezenas de telas, carregar tudo de uma vez deixa a primeira abertura lenta. Com lazy loading, o código de cada tela só é baixado quando o usuário entra nela. O guard impede o acesso a áreas protegidas.',
    usage: 'As rotas ficam em app.routes.ts, com loadComponent e import(). O header usa routerLink e routerLinkActive para navegar sem recarregar a página. O authGuard lê o AuthSession e redireciona com createUrlTree quando o usuário não está logado.',
    code: `export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'extrato' },
  {
    path: 'pix',
    canActivate: [authGuard],
    loadComponent: () => import('./features/pix/pix').then((m) => m.Pix),
  },
];

export const authGuard: CanActivateFn = () => {
  const session = inject(AuthSession);
  return session.loggedIn() || inject(Router).createUrlTree(['/extrato']);
};`,
  },
  {
    heading: 'Lição 8: formulários reativos com validação',
    what: 'O formulário é definido no código, com FormBuilder, FormGroup e Validators. O HTML só se liga a ele com formGroup e formControlName.',
    why: 'Num banco, as regras de um Pix, como chave e valor, precisam ser claras, testáveis e reaproveitáveis. Com formulário reativo a validação fica no TypeScript, onde dá para testar sem abrir o navegador.',
    usage: 'O FormGroup tem os campos key, amount e description, cada um com seus Validators. O template mostra os erros quando o campo foi tocado. No envio, se o formulário for inválido, markAllAsTouched revela todos os erros. Se for válido, mostra a confirmação e faz reset.',
    code: `form = this.fb.group({
  key: ['', [Validators.required, Validators.minLength(5)]],
  amount: [0, [Validators.required, Validators.min(0.01)]],
  description: ['', [Validators.maxLength(60)]],
});

submit() {
  if (this.form.invalid) {
    this.form.markAllAsTouched();
    return;
  }
  // enviar o Pix...
  this.form.reset();
}`,
  },
  {
    heading: 'Testes unitários (TestBed e HttpTestingController)',
    what: 'Testes automáticos que montam um componente ou serviço isolado e verificam o comportamento. O TestBed cria um mini Angular só para o teste, e o HttpTestingController finge o servidor, sem rede de verdade.',
    why: 'Em banco, ninguém mexe em código de dinheiro sem teste. Teste unitário é pedido explícito na vaga: ele protege o saldo, o filtro e as regras quando alguém mexe no código depois.',
    usage: 'Para componentes com input obrigatório, use fixture.componentRef.setInput. Para serviços com HTTP, provideHttpClientTesting, expectOne para conferir a chamada, flush para responder e verify no afterEach para garantir que nada ficou pendente. Para rota e links, provideRouter([]).',
    code: `import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

describe('TransactionApi', () => {
  it('busca todas as transações', () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const api = TestBed.inject(TransactionApi);
    const http = TestBed.inject(HttpTestingController);

    let result: Transaction[] = [];
    api.getAll().subscribe(list => (result = list));

    http.expectOne('/api/transactions.json').flush([{ id: 1 }]);
    expect(result.length).toBe(1);
    http.verify();
  });
});`,
  },
  {
    heading: 'Storybook e design system',
    what: 'Um catálogo visual onde cada componente aparece isolado, em vários estados, sem precisar subir o app inteiro. Cada estado é uma story, escrita num arquivo .stories.ts ao lado do componente.',
    why: 'Bancos têm identidade visual própria e uma biblioteca de componentes compartilhada entre times. O Storybook documenta essa biblioteca e deixa designers e devs verem e testarem as peças. Storybook e design system aparecem como diferenciais na vaga.',
    usage: 'Crie uma story para cada estado importante do componente: entrada e saída, com e sem código, vazio, erro. Os args alimentam os input(). Com a tag autodocs, o Storybook gera a página de documentação sozinho.',
    code: `import type { Meta, StoryObj } from '@storybook/angular';
import { TransactionRow } from './transaction-row';

const meta: Meta<TransactionRow> = {
  title: 'Bankly/TransactionRow',
  component: TransactionRow,
  tags: ['autodocs'],
};
export default meta;

export const Entrada: StoryObj<TransactionRow> = {
  args: {
    transaction: {
      id: 1,
      description: 'Salário',
      amount: 5000,
      type: 'credit',
      date: '2026-11-05',
    },
  },
};`,
  },
  {
    heading: 'Micro frontends (Native Federation)',
    what: 'Dividir o front em apps independentes. O shell (bankly) é a casca com o menu e as rotas, e cada remote (cartoes) é outro app, com build e deploy próprios. O shell carrega o remote em tempo de execução, lendo um manifesto com o endereço dele.',
    why: 'Em bancos grandes, vários times mexem no mesmo produto. Com micro frontends, cada time publica a sua parte sem esperar o resto e sem recompilar o app todo. É um requisito explícito da vaga.',
    usage: 'O remote expõe uma tela no federation.config.mjs (exposes). O shell lista o remote no federation.manifest.json e carrega a tela na rota com loadRemoteModule. As bibliotecas, como o Angular, são compartilhadas para não baixar duas vezes, e os dados de idioma pedem shareAngularLocales.',
    code: `// shell: app.routes.ts
{
  path: 'cartoes',
  canActivate: [authGuard],
  loadComponent: () =>
    loadRemoteModule('cartoes', './Cards').then(m => m.Cards),
},

// remote: federation.config.mjs
exposes: {
  './Cards': './projects/cartoes/src/app/cards.ts',
},

// shell: public/federation.manifest.json
{ "cartoes": "http://localhost:4201/remoteEntry.json" }`,
  },
];