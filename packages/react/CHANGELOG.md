# Changelog

## [1.54.1](https://github.com/ogcio/govie-ds/compare/react-lib-v1.54.0...react-lib-v1.54.1) (2026-12-18)


### Bug Fixes

* **AB#43051:** make label required in react for sidenavgroup ([b8b8a3b](https://github.com/ogcio/govie-ds/commit/b8b8a3b497e5a2ab1b05ca534fef0c8e1bd69a3a))


### Miscellaneous Chores

* **AB#48746:** bump vite to patched releases for CVE-2026-140097 ([d6315c1](https://github.com/ogcio/govie-ds/commit/d6315c112283a9f4f4b95497b24107b1e594c312))

## [1.54.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.53.0...react-lib-v1.54.0) (2026-12-15)


### Features

* **AB#42228:** update SideNav descriptions and add a SideNavItemLink Selected story ([9f89561](https://github.com/ogcio/govie-ds/commit/9f895618e8ef1c5330a3429924867866483059d2))
* **AB#42233:** check the labelled breadcrumb ellipsis in the shared stories ([1efccb6](https://github.com/ogcio/govie-ds/commit/1efccb60b38b4f29deca355be1a17063a39d4264))
* **AB#46057:** require a label on the core header navigation ([7fe6d03](https://github.com/ogcio/govie-ds/commit/7fe6d03d7ee37dc18821c36383bde029011881d3))
* **AB#46057:** require a label on the React header navigation ([b4d2bc2](https://github.com/ogcio/govie-ds/commit/b4d2bc235aeb47f0ab9affddfa5645916f1fae35))


### Bug Fixes

* **AB#41620:** resolve slot type conflict + remove redundant href ([1825671](https://github.com/ogcio/govie-ds/commit/1825671e5b0321cf4b9e37f6148e34481863fe19))
* **AB#46237:** show the HeaderSection stories on small viewports ([c1d32b2](https://github.com/ogcio/govie-ds/commit/c1d32b2f4bbcfea675b7e7be57fdee099ab0fc9f))


### Miscellaneous Chores

* **AB#42190:** declare scale types as literal unions ([d00a770](https://github.com/ogcio/govie-ds/commit/d00a7701d4d5bb67e73cb47d6a612c3ba96bdb25))
* **AB#42190:** remove the unused ValueOf type ([7fb1993](https://github.com/ogcio/govie-ds/commit/7fb19933dd6041542cf5bf6d4dc64037ddefc4af))
* **AB#42190:** use the Size type in the normalizeSize function ([85089c6](https://github.com/ogcio/govie-ds/commit/85089c6b214a1926c323eb1e68764ea3dbbd40eb))
* **AB#44544:** add a label to the shared pagination ellipsis story ([253efcb](https://github.com/ogcio/govie-ds/commit/253efcbcf254b4cd8b029cbffdaec35d8348370a))
* **AB#47976:** import lodash methods one by one in core ([414bc4a](https://github.com/ogcio/govie-ds/commit/414bc4a31b7e20f0c4d839a830a7171aae66d900))
* **AB#47976:** import lodash methods one by one in react ([8ef7ccc](https://github.com/ogcio/govie-ds/commit/8ef7ccc47016d0fe5b3d10a5647002df4a01219e))

## [1.53.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.52.0...react-lib-v1.53.0) (2026-12-01)


### Features

* **AB#42227:** declare sidenav content argTypes per framework ([fc7bcd4](https://github.com/ogcio/govie-ds/commit/fc7bcd4858a679898cab21d45f95833d636a9c1d))
* **AB#42227:** update the sidenav family meta ([ac4fa8a](https://github.com/ogcio/govie-ds/commit/ac4fa8a747009e9f655b897a6a0522ffd1d2f967))
* **AB#44526:** enable aria-current=page to visually distinguish active sidenavitem ([c13a555](https://github.com/ogcio/govie-ds/commit/c13a5553d14e85fe0df151afd71edb27d70952e2))
* **AB#44526:** generate native router story for SideNavItemLink ([f783c8c](https://github.com/ogcio/govie-ds/commit/f783c8c481b6633ed81cdfe07ac073cfa22d1894))
* **AB#44526:** improve Pagination family stories ([9c098bc](https://github.com/ogcio/govie-ds/commit/9c098bc5e8c0fa72f4bbd0808267d6a9dd3d9e8a))
* **AB#44744:** add native class and style argTypes per framework ([51e88ba](https://github.com/ogcio/govie-ds/commit/51e88ba25e6ca40f06a196fad654f44a147accd2))
* **AB#44744:** expose the React footer family with a native style prop ([c6bf358](https://github.com/ogcio/govie-ds/commit/c6bf358516eefd9c48dee83c8650e0c7b15f35e7))
* **AB#44750:** add native vue wrappers for sidenav items ([f9d3c89](https://github.com/ogcio/govie-ds/commit/f9d3c89b48a4ae0582cef135261ce55420aed9ad))
* **AB#44750:** restructure sidenav components ([3cda95c](https://github.com/ogcio/govie-ds/commit/3cda95c80ade1fb53ed015bd674f579984da9ccb))
* **AB#45583:** enable asChild prop in React Pagination & update/add stories ([bf5994d](https://github.com/ogcio/govie-ds/commit/bf5994d9cd05e9a4cfffd46e4ac8691173dafbb4))
* **AB#45794:** add native class and style argTypes per framework ([d54c4f0](https://github.com/ogcio/govie-ds/commit/d54c4f08d3bc224b725111768f48b7894518ad92))
* **AB#45795:** add native class and style argTypes per framework ([599ca6c](https://github.com/ogcio/govie-ds/commit/599ca6ca095c0b721d3dfbc7a95137e7ac421fee))
* **AB#46233:** add native class and style argTypes to the paragraph stories ([137185e](https://github.com/ogcio/govie-ds/commit/137185efca2b7344809d1d1411fb9083e9e24a9d))
* **AB#46233:** add native class and style argTypes to the typography stories ([7cc6b56](https://github.com/ogcio/govie-ds/commit/7cc6b56f9c48473dfd4c415e816834807c8656d3))
* **AB#46234:** use the shared class and style argTypes in the action stories ([80efe09](https://github.com/ogcio/govie-ds/commit/80efe09ab15a315e455d8b8485f5c6d4005def9a))


### Bug Fixes

* **AB#44735:** add native class and style argTypes per framework ([a0dd5e0](https://github.com/ogcio/govie-ds/commit/a0dd5e06e1556acea86a31d476c25ef5414ec209))
* **AB#44735:** remove className and styles from the Box meta ([745d3fc](https://github.com/ogcio/govie-ds/commit/745d3fc6b7057e4aa6c3c0b31d13a985c785a48b))
* **AB#45583:** prevent Pagination story links navigating the Storybook iframe ([8750e98](https://github.com/ogcio/govie-ds/commit/8750e9825f4de96551171e5e8bf326df6803391f))
* **SideNavGroup:** make children optional to patch story type issue ([248a531](https://github.com/ogcio/govie-ds/commit/248a5311804087e03712909d5791d7b568384c68))


### Miscellaneous Chores

* **AB#46250:** stop loading the stylesheet in the jsdom unit project ([1d8c141](https://github.com/ogcio/govie-ds/commit/1d8c1413d8494c58506301488779c8eb617abd70))
* **AB#46589:** scope coverage to the shipped api ([374ae87](https://github.com/ogcio/govie-ds/commit/374ae87655ecf544ba8d3afd1b58fd5078eaa381))

## [1.52.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.51.0...react-lib-v1.52.0) (2026-11-17)


### Features

* **AB#45449:** document disabled pattern ([ab4c5b0](https://github.com/ogcio/govie-ds/commit/ab4c5b0848d7ec02780d1c81eb04502678b53cb6))


### Bug Fixes

* **AB#38397:** keep links focusable when aria-hidden is "false" ([cab750f](https://github.com/ogcio/govie-ds/commit/cab750fd692c912e74d4efc7da76e18f7eb31daf))
* **AB#44292:** add background to side-nav-item selected ([f3eb2f6](https://github.com/ogcio/govie-ds/commit/f3eb2f668b77001b05b72df05a1336cc901701d6))
* **AB#44733:** accept string aria-hidden values on text and paragraph atoms ([4e75cb2](https://github.com/ogcio/govie-ds/commit/4e75cb229fe27d6be654a925db62d35de79ecc82))
* **AB#44733:** document className and styles only in the React Text story ([dfe8320](https://github.com/ogcio/govie-ds/commit/dfe83207fb7afe9298cab6e414eb4417540c9fa8))
* **AB#44736:** accept string values on button aria state props ([b231390](https://github.com/ogcio/govie-ds/commit/b231390179b3e25adf6291f61cc24d2cedb76e9f))
* **AB#44736:** document className and styles only in the React action stories ([844ec27](https://github.com/ogcio/govie-ds/commit/844ec27efa37d6e676818909fd9aaa0e39a6707e))
* **AB#44736:** normalise the download attribute on links and link buttons ([79ae07c](https://github.com/ogcio/govie-ds/commit/79ae07caddfbd96ad0a6ae5d24d16f6f84cf4593))
* **AB#44749:** accept string aria-expanded values on the header nav button ([68f6d15](https://github.com/ogcio/govie-ds/commit/68f6d15008fbc0308f7d3959a9b5ea3d4fc9fb1d))
* **AB#44749:** document className and styles only in the React header stories ([9e11458](https://github.com/ogcio/govie-ds/commit/9e11458fba8588c1cffec48f735b1987bafa0095))
* **AB#45392:** update storybook to 10.6.6 ([1b96958](https://github.com/ogcio/govie-ds/commit/1b969588b39f06bd053b2170a3ee3e471b7aeece))


### Miscellaneous Chores

* **AB#43036:** compose static list classes through tv ([749264b](https://github.com/ogcio/govie-ds/commit/749264b2489562532f04984dc2b9c5d4446a1464))
* **AB#44292:** cleanup sidenav descriptions ([0a399f8](https://github.com/ogcio/govie-ds/commit/0a399f862379008b0ee87cc24600fa1afe08aeca))
* **AB#45671:** remove the generated atoms barrel ([aaa00fc](https://github.com/ogcio/govie-ds/commit/aaa00fc02d86fecfe1b5f2825831b7a9530a70e4))

## [1.51.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.50.0...react-lib-v1.51.0) (2026-11-03)


### Features

* **AB#42647:** export React Pagination family and stories ([57204ef](https://github.com/ogcio/govie-ds/commit/57204ef522ccb284b5fd62d142829b1265612408))
* **AB#44012:** publish the header family with a native Angular API ([051c3e2](https://github.com/ogcio/govie-ds/commit/051c3e230ae98643fa994c2e033e7289e0e72d46))
* **AB#44012:** rework header nav links into granular parts ([72fcf8a](https://github.com/ogcio/govie-ds/commit/72fcf8abdf409c7dd2a3a35d888ac9ad3df4df94))
* **AB#44012:** update Header Storybook ([e178f99](https://github.com/ogcio/govie-ds/commit/e178f9907905d292c390ce94a72bfcbf19ea8ef7))
* **AB#44123:** rework pagination for native angular ([d0b10c8](https://github.com/ogcio/govie-ds/commit/d0b10c8d7f48df5e1fa9465e8354d8878511a041))
* **AB#44124:** rework breadcrumb items into granular parts ([ee9a351](https://github.com/ogcio/govie-ds/commit/ee9a3512ebfae65c79ee4090e10bf6e83cbbc7b4))
* **AB#44653:** add angular and react stories for breadcrumbs ([0e34d8c](https://github.com/ogcio/govie-ds/commit/0e34d8cafe39c957eaded3de7ac3e85321a58c80))
* **AB#44654:** add angular stories for pagination ([171241f](https://github.com/ogcio/govie-ds/commit/171241f62705a369174d4e81d57e283c98cdaada))


### Miscellaneous Chores

* **AB#44011:** cleanup footer stories ([d0719e6](https://github.com/ogcio/govie-ds/commit/d0719e67f4a72e5c1b011a1d88402edcd5ce3412))
* **AB#45007:** regenerate visual baselines for playwright 1.64.1 ([ca74e1d](https://github.com/ogcio/govie-ds/commit/ca74e1dc78829b58389e2846ea1bcb1e7680b04c))
* **storybook:** drop redundant autodocs tags ([d2dc2f4](https://github.com/ogcio/govie-ds/commit/d2dc2f478cbf8b87935a98a91a5f3a7b8bcf4de4))

## [1.50.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.49.0...react-lib-v1.50.0) (2026-10-20)


### Features

* **AB#39577:** implement Pagination atoms in core ([2b09518](https://github.com/ogcio/govie-ds/commit/2b09518f192fa97f95ad9ff4e73b8f6d7d7ad3c7))
* **AB#41725:** add breadcrumb family to react storybook ([7f1b416](https://github.com/ogcio/govie-ds/commit/7f1b416fc4da41b4cbdeef823bc69d6fe8e3e4e2))
* **AB#44010:** add Angular LinkButton wrapper and directive ([ffcc56c](https://github.com/ogcio/govie-ds/commit/ffcc56ce358c4a5c5fdcf3a38290b6f7a8a60d42))
* **AB#44010:** add Angular router examples for Link and LinkButton ([8b3093f](https://github.com/ogcio/govie-ds/commit/8b3093f5b20df0c4c06577b83e5e78bb8027767c))
* **AB#44210:** add 'styles' prop to BreadcrumbEllipsis ([816e784](https://github.com/ogcio/govie-ds/commit/816e784c156af270c1a8bc0dae7f6f3b23f37cb9))
* **AB#44210:** add native react wrappers to breadcrumb/link ([0b03f61](https://github.com/ogcio/govie-ds/commit/0b03f61981d38b9825197e722149fdf7b039691a))
* **AB#44210:** deprecate legacy breadcrumbs & export new ([d84ae19](https://github.com/ogcio/govie-ds/commit/d84ae195683ef01f5ebc1e4ee5f37737a657efde))


### Bug Fixes

* **AB#44210:** keep list-item classes on asChild breadcrumb links ([a6f9ba7](https://github.com/ogcio/govie-ds/commit/a6f9ba76f90b8cbaad9a66ae44c3f3472d4c6d8b))
* **AB#44263:** add aria-current to Button ([a371e64](https://github.com/ogcio/govie-ds/commit/a371e64bea709762ed88c1b5be0b5ee45be89761))


### Miscellaneous Chores

* **AB#41198:** exclude generated icons from test coverage ([a42fe78](https://github.com/ogcio/govie-ds/commit/a42fe7812136f867de0eea40dc164c1c7f779a00))
* **AB#41725:** type shared breadcrumb story args explicitly ([f3b04c7](https://github.com/ogcio/govie-ds/commit/f3b04c745e05cfafc047a7d919c311a9c02d7122))
* **AB#44010:** clean up Button and IconButton stories ([22dd10d](https://github.com/ogcio/govie-ds/commit/22dd10d3fb81278725bb8d38dde5c3d7b36e560b))
* **AB#44010:** extract IconButton styles into their own module ([d50f50d](https://github.com/ogcio/govie-ds/commit/d50f50d571b9766c5d45bb5556dc042af5f905fc))

## [1.49.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.48.0...react-lib-v1.49.0) (2026-10-06)


### Features

* **AB#39576:** implement breadcrumbs in mitosis-core ([a87ed7b](https://github.com/ogcio/govie-ds/commit/a87ed7b95982291936c6cc8e8e563619755ac817))
* **AB#41718:** add stories for sidenav family ([5f2a39d](https://github.com/ogcio/govie-ds/commit/5f2a39d8daa6de82ea805a3fb3fce11384c95801))
* **AB#44009:** add Angular Box wrapper with a native public API ([d44a29b](https://github.com/ogcio/govie-ds/commit/d44a29b23c13f5066cd18049b0ff8aa2cfdf38e7))
* **AB#44009:** add Angular Container wrapper with a native public API ([93a8c51](https://github.com/ogcio/govie-ds/commit/93a8c51a99022db003f64b9b2f0b66a3e34d250f))
* **AB#44009:** add Angular Divider wrapper with a native public API ([18cd15f](https://github.com/ogcio/govie-ds/commit/18cd15f098771888386719f93a6b04c00430bef1))
* **AB#44009:** add Angular Grid wrapper with a native public API ([0012b75](https://github.com/ogcio/govie-ds/commit/0012b751babe3e5d34a75be657a08cdf6eb98106))
* **AB#44009:** add Angular Stack wrapper with a native public API ([a06a8a3](https://github.com/ogcio/govie-ds/commit/a06a8a3e88036d97be4614acd128e6648c3d1dbe))


### Bug Fixes

* **AB#41718:** align SideNavHeading inset with items ([7b2eb69](https://github.com/ogcio/govie-ds/commit/7b2eb69cab75282c79a38e058a32bc3b46f7fe0b))


### Miscellaneous Chores

* **AB#41718:** align SideNav stories with their args and public API ([e051e7a](https://github.com/ogcio/govie-ds/commit/e051e7a41edd38e2e445c5d7e17617aa14608e50))
* **AB#43755:** extract Paragraph and InsetText styles into their own modules ([80af6c8](https://github.com/ogcio/govie-ds/commit/80af6c80bd1130e36478ff1dc254f05a43dc912a))
* **container:** note where the default gutters come from ([bcc0ea6](https://github.com/ogcio/govie-ds/commit/bcc0ea61056667ec9e8acf9e36eda434cefe4668))

## [1.48.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.47.0...react-lib-v1.48.0) (2026-09-22)


### Features

* **AB#38913:** Introduce SideNav component family ([#1058](https://github.com/ogcio/govie-ds/issues/1058)) ([810d33f](https://github.com/ogcio/govie-ds/commit/810d33f34669d8b1c96225c1b6a721129140825a))
* **AB#42644:** add asChild to SideNavLink ([#1062](https://github.com/ogcio/govie-ds/issues/1062)) ([35af6bf](https://github.com/ogcio/govie-ds/commit/35af6bfcad532dec983626a2e946b89f470edacc))
* **AB#42936:** Add trailing action slot to SideNav family ([#1061](https://github.com/ogcio/govie-ds/issues/1061)) ([346c16f](https://github.com/ogcio/govie-ds/commit/346c16ff48c280f6867ef4599ecfebaf0d0b819e))


### Miscellaneous Chores

* **AB#41179:** make unused imports an error ([87da4ad](https://github.com/ogcio/govie-ds/commit/87da4adf741e8cd3dcf4d609a4989f2b857859a5))
* **AB#42189:** name every boolean ARIA prop in useDefaultProps ([ee64f0d](https://github.com/ogcio/govie-ds/commit/ee64f0db2599711912549bd67caa82b8ee23bacc))
* **AB#43002:** scope the React config's own blocks with basePath ([c6bd37b](https://github.com/ogcio/govie-ds/commit/c6bd37ba8c6d2d9fba32e932206382821332611c))

## [1.47.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.46.0...react-lib-v1.47.0) (2026-09-08)


### Features

* **AB#41262:** add verbatimModuleSyntax and type-side-effects rule ([377312f](https://github.com/ogcio/govie-ds/commit/377312f4cc137064317f8323330be6c2334d3223))
* **AB#41817:** Header docs migration guide ([#1043](https://github.com/ogcio/govie-ds/issues/1043)) ([1a95cdd](https://github.com/ogcio/govie-ds/commit/1a95cdd01fcbf5a3984b1ac03a8dd9f3f7846904))
* **AB#41826:** focus style fixes for HeaderLogo & HeaderTitle ([eb6f39b](https://github.com/ogcio/govie-ds/commit/eb6f39be7de302ca22e6f3c6bb7c65158563d74d))
* **AB#42189:** preserve boolean prop defaults across frameworks ([8663549](https://github.com/ogcio/govie-ds/commit/86635493e0775647bbef00aa945a7cabba08b3a5))
* **AB#42216:** Add asChild support to HeaderNavItemLink ([#1046](https://github.com/ogcio/govie-ds/issues/1046)) ([b4a8e46](https://github.com/ogcio/govie-ds/commit/b4a8e465a6d4fb9e7456c92e66acc4528f02e8a7))
* **AB#42305:** move Core focus styling onto semantic tokens and ring utilities ([bfca2d8](https://github.com/ogcio/govie-ds/commit/bfca2d89b72907f3bb3e421e49d9b4996b7b5e25))


### Bug Fixes

* **AB#42108:** require onClose, add testid, improve  stories ([#1045](https://github.com/ogcio/govie-ds/issues/1045)) ([7041476](https://github.com/ogcio/govie-ds/commit/7041476e057181d78cdefc52399eb2ccbbb91024))
* **AB#42189:** omit download attributes for falsy values ([df68ce3](https://github.com/ogcio/govie-ds/commit/df68ce3947cbd3df0bca048713a5ace05e6672fa))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @ogcio/design-system-tailwind bumped to 1.27.0
    * @ogcio/theme-govie bumped to 1.21.8

## [1.46.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.45.0...react-lib-v1.46.0) (2026-08-21)


### Features

* **AB#40841:** expose header, add storybook ([84fd550](https://github.com/ogcio/govie-ds/commit/84fd5501a3b44996fe53e42b46f1e8dd11556769))
* **AB#41375:** set up ESLint in the Mitosis core package ([a9e2fa1](https://github.com/ogcio/govie-ds/commit/a9e2fa14601acc75da39c9303fbfc410fd7d8225))
* **AB#41816:** add examples ([096da95](https://github.com/ogcio/govie-ds/commit/096da95dae8ba047f4732b81f9d019c189dbf0b8))
* **AB#41816:** add react docs and composable header to example ([096da95](https://github.com/ogcio/govie-ds/commit/096da95dae8ba047f4732b81f9d019c189dbf0b8))
* **AB#41816:** remove changes to headertitle ([096da95](https://github.com/ogcio/govie-ds/commit/096da95dae8ba047f4732b81f9d019c189dbf0b8))
* **AB#41816:** spelling ([096da95](https://github.com/ogcio/govie-ds/commit/096da95dae8ba047f4732b81f9d019c189dbf0b8))
* **AB#41972:** Improve the utility bar focus visuals to match the legacy header design ([#1037](https://github.com/ogcio/govie-ds/issues/1037)) ([2f33dfc](https://github.com/ogcio/govie-ds/commit/2f33dfcf14c3059d5f06db364b8f9ae45c65dfbd))
* **AB#41972:** update navlink styles ([ca57c86](https://github.com/ogcio/govie-ds/commit/ca57c8640ac4879cc9bb2b246c1f5fdabd35c726))


### Bug Fixes

* **AB#40510:** bound the Stack gap prop to the spacing scale ([7cb01d1](https://github.com/ogcio/govie-ds/commit/7cb01d125ca454cc2664b5622dbeee5dcfc55560))

## [1.45.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.44.0...react-lib-v1.45.0) (2026-08-11)


### Features

* **AB#40291:** update autocomplete stories for view/interaction ([a77b2d0](https://github.com/ogcio/govie-ds/commit/a77b2d08b694c4f3de4da9af0abcb2b735403d44))
* **AB#40371:** group Footer atoms and align styles with the core convention ([e434cfe](https://github.com/ogcio/govie-ds/commit/e434cfedb722f473781e900ddca168787e62108e))
* **AB#40371:** rework the styling and helper architecture ([eac175a](https://github.com/ogcio/govie-ds/commit/eac175a11c7ef80937c857ee282b86dee3f4703f))
* **AB#40479:** add controlled state props to Drawer ([#1027](https://github.com/ogcio/govie-ds/issues/1027)) ([2473ffb](https://github.com/ogcio/govie-ds/commit/2473ffb5d0e56b322efface0b00ce3d661d09e16))
* **AB#41178:** set up ESLint in the Angular package ([049f5ea](https://github.com/ogcio/govie-ds/commit/049f5ea4d20fc95a6e451674e7aa21e8b14e0274))
* **AB#41205:** make children optional and align storybook metas with props ([a0cf9f5](https://github.com/ogcio/govie-ds/commit/a0cf9f50b8f1de2bcc997e6fb229392706dc9ac7))


### Bug Fixes

* **AB#40291:** support dynamic input ID in Autocomplete ([7a421a7](https://github.com/ogcio/govie-ds/commit/7a421a7ce1b040cc90d73f28f351fd4b705987c3))
* **AB#40478:** stabilise SelectNext interaction tests ([99651c7](https://github.com/ogcio/govie-ds/commit/99651c798eed5f16b932f7c3281bfe7b9f6aeaee))

## [1.44.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.43.0...react-lib-v1.44.0) (2026-07-28)


### Features

* **AB#39515:** adding Header family atoms ([703f1e8](https://github.com/ogcio/govie-ds/commit/703f1e865ecb5e83299e845fcc8704566a9d7b00))
* **AB#39515:** restructure and finalise Header family atoms ([3581b23](https://github.com/ogcio/govie-ds/commit/3581b233ad468671853c48f7e989768ee81f192c))
* **AB#40438:** add footer migration guide for React docs ([fbe9ea0](https://github.com/ogcio/govie-ds/commit/fbe9ea083f2168d351869520cc9f8f16442354fb))
* **AB#40896:** embed the content Container in FooterSection ([54fae0d](https://github.com/ogcio/govie-ds/commit/54fae0d32f34d48088a25e6d151a619aa396864d))
* **AB#41063:** make the auto-generation notice valid for Vue SFCs ([86d4c25](https://github.com/ogcio/govie-ds/commit/86d4c2534f56c9eb7e00323757554c22d29435dd))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @ogcio/design-system-tailwind bumped to 1.26.3

## [1.43.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.42.0...react-lib-v1.43.0) (2026-07-14)


### Features

* **AB#39587:** add full Footer family ([#998](https://github.com/ogcio/govie-ds/issues/998)) ([da25521](https://github.com/ogcio/govie-ds/commit/da255216526a75d32c12b1fc60f160e0d024177a))
* **AB#40169:** remove Material Symbols from Docs and Examples ([#1000](https://github.com/ogcio/govie-ds/issues/1000)) ([297096d](https://github.com/ogcio/govie-ds/commit/297096d41fcbebc19e4c3c9074ef4d09977a7601))


### Bug Fixes

* **AB#40337:** make the default Link variant inert to visited and underline ([0c9016c](https://github.com/ogcio/govie-ds/commit/0c9016cc5c492666ede987a186cb82e7aa2df149))
* **AB#40372:** extract variant logic from the Link component ([7763442](https://github.com/ogcio/govie-ds/commit/7763442bb09fcad945be22e40664d6495177d609))
* **AB#40477:** remove dataTestId from Modal triggerButton ([#1010](https://github.com/ogcio/govie-ds/issues/1010)) ([1fea197](https://github.com/ogcio/govie-ds/commit/1fea197351f0f2ebfccc4be6c5508fedfb0f7590))

## [1.42.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.41.0...react-lib-v1.42.0) (2026-07-01)


### Features

* **AB#34759:** Adding "multiple" prop in Autocomplete ([#993](https://github.com/ogcio/govie-ds/issues/993)) ([ad88325](https://github.com/ogcio/govie-ds/commit/ad88325485f694e663bdd6cdf1884a467967df7b))
* **AB#39585:** add FooterLogo component ([#996](https://github.com/ogcio/govie-ds/issues/996)) ([d7c3ef0](https://github.com/ogcio/govie-ds/commit/d7c3ef04e244fc9af79908c3e574a32938107275))


### Bug Fixes

* **AB#39751:** bump underline offset for Safari WebKit ([ee74bdb](https://github.com/ogcio/govie-ds/commit/ee74bdb5a08f63e6aee1fb0d861e2ee562a70225))
* **AB#40245:** divider orientation ([#999](https://github.com/ogcio/govie-ds/issues/999)) ([054a1be](https://github.com/ogcio/govie-ds/commit/054a1be2c4e6b30d50370eba9ce172a80bb03e66))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @ogcio/design-system-tailwind bumped to 1.26.2

## [1.41.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.40.0...react-lib-v1.41.0) (2026-06-24)


### Features

* **AB#38091:** deprecate Font Material Symbols ([#984](https://github.com/ogcio/govie-ds/issues/984)) ([a2f5950](https://github.com/ogcio/govie-ds/commit/a2f5950cacd1261f7163b9211b753b837dfb2ae1))
* **AB#38538:** Adding Footer atom ([#988](https://github.com/ogcio/govie-ds/issues/988)) ([4bd86e1](https://github.com/ogcio/govie-ds/commit/4bd86e1858faac709849c69955d159e427c4ea60))
* **AB#39308:** use component SVG icons on the Docs webapp ([#987](https://github.com/ogcio/govie-ds/issues/987)) ([3f58fb3](https://github.com/ogcio/govie-ds/commit/3f58fb3be56d6d79ad10d922a24666796ccb9eac))


### Bug Fixes

* **AB#39533:** process React Nodes in SelectNext to support rich text ([#992](https://github.com/ogcio/govie-ds/issues/992)) ([a4b65b7](https://github.com/ogcio/govie-ds/commit/a4b65b73858d27a11f8db15d8d7f7a035f059e33))

## [1.40.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.39.0...react-lib-v1.40.0) (2026-06-15)


### Features

* **AB#38090:** render all icons as mitosis svg for Icon ([#975](https://github.com/ogcio/govie-ds/issues/975)) ([4f472bb](https://github.com/ogcio/govie-ds/commit/4f472bbef42d95c6d1e14dba99fdb213054eca73))
* **AB#38402:** add LinkButton atom component ([#982](https://github.com/ogcio/govie-ds/issues/982)) ([a12ec49](https://github.com/ogcio/govie-ds/commit/a12ec4973c38c5c3930d7e7202d15186f1f94038))
* **AB#38534:** Adding FooterSection atom ([#976](https://github.com/ogcio/govie-ds/issues/976)) ([ebcd215](https://github.com/ogcio/govie-ds/commit/ebcd2157947e588e5f950308a925012414793b78))
* **AB#39534:** remove filled prop and references ([#986](https://github.com/ogcio/govie-ds/issues/986)) ([edaf65f](https://github.com/ogcio/govie-ds/commit/edaf65f69e7c956a75e5b4c958c4654b36c072fc))

## [1.39.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.38.0...react-lib-v1.39.0) (2026-06-09)


### Features

* **AB#36276:** animate Chevron Icons in Components ([#974](https://github.com/ogcio/govie-ds/issues/974)) ([1f40ac4](https://github.com/ogcio/govie-ds/commit/1f40ac4fe7d1206805da4c14d6b367af23d295ea))
* **AB#38397:** Adding Link atom component ([#969](https://github.com/ogcio/govie-ds/issues/969)) ([9495c25](https://github.com/ogcio/govie-ds/commit/9495c25722689ac23e0253e7e005121448b87ab7))
* **AB#38597:** Adding react Link wrapper ([#973](https://github.com/ogcio/govie-ds/issues/973)) ([9495c25](https://github.com/ogcio/govie-ds/commit/9495c25722689ac23e0253e7e005121448b87ab7))


### Bug Fixes

* **AB#37835:** Adding 1600 for 2xl ([#978](https://github.com/ogcio/govie-ds/issues/978)) ([1c3a730](https://github.com/ogcio/govie-ds/commit/1c3a7302a10382ed63f2a430ccca8b91221e923a))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @ogcio/design-system-tailwind bumped to 1.26.1
    * @ogcio/theme-govie bumped to 1.21.7

## [1.38.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.37.0...react-lib-v1.38.0) (2026-06-02)


### Features

* **AB#35133:** inline tailwind conditional components ([#958](https://github.com/ogcio/govie-ds/issues/958)) ([85c5ad3](https://github.com/ogcio/govie-ds/commit/85c5ad375e9ab5e05770567cfece324ee6957068))
* **AB#37755:** upgrade React package build to Vite 8 ([#957](https://github.com/ogcio/govie-ds/issues/957)) ([117e2df](https://github.com/ogcio/govie-ds/commit/117e2df18048fd5f5f3d674f347a4e5880bc54e1))
* **AB#37991:** Adding actions to SideNavItem ([#970](https://github.com/ogcio/govie-ds/issues/970)) ([5775b9d](https://github.com/ogcio/govie-ds/commit/5775b9d5026641d685912a7333dd71e32b09c11d))
* **AB#38086:** migrate header icons to mitosis ([#964](https://github.com/ogcio/govie-ds/issues/964)) ([0900af7](https://github.com/ogcio/govie-ds/commit/0900af7b9f007404aa544f86d2b286dea5281add))
* **AB#38087:** add SVG Icons to breadcrumbs and pagination components ([375014d](https://github.com/ogcio/govie-ds/commit/375014dcf723501d5a4b47c369cafddc367d259f))
* **AB#38088:** migrate Tick icon ([#965](https://github.com/ogcio/govie-ds/issues/965)) ([5a88a56](https://github.com/ogcio/govie-ds/commit/5a88a5672bf9bdb0b8fe00a32019ff9a9f3d2f37))
* **AB#38089:** migrate table icons ([#972](https://github.com/ogcio/govie-ds/issues/972)) ([6bda5cb](https://github.com/ogcio/govie-ds/commit/6bda5cbf8bbd5d4355359c00632393b7dbc4722d))


### Bug Fixes

* **AB#38847:** button default type ([#971](https://github.com/ogcio/govie-ds/issues/971)) ([60827ea](https://github.com/ogcio/govie-ds/commit/60827ea8cbc8109a035d5f4d1f00963d1560c0ec))

## [1.37.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.36.0...react-lib-v1.37.0) (2026-05-19)


### Features

* **AB#37145:** add href to header title and logo ([b439398](https://github.com/ogcio/govie-ds/commit/b4393985112c6534eabec9011869a0b4a315193c))
* **AB#37418:** Add Box atom component ([#942](https://github.com/ogcio/govie-ds/issues/942)) ([d4262e0](https://github.com/ogcio/govie-ds/commit/d4262e0e4e84a3a4be502f55c999f2af606a6f89))
* **AB#37422:** Adding Divider mitosis component ([#953](https://github.com/ogcio/govie-ds/issues/953)) ([8b56142](https://github.com/ogcio/govie-ds/commit/8b5614237922b8bc6ff8846767b1f6f4d51316c9))
* **AB#37432:** Adding Grid mitosis component  ([#939](https://github.com/ogcio/govie-ds/issues/939)) ([13d2f50](https://github.com/ogcio/govie-ds/commit/13d2f50110e252a1cce985ad8f6f4cd44566c958))


### Bug Fixes

* **AB#37945:** sync icon stories ([#960](https://github.com/ogcio/govie-ds/issues/960)) ([085cadd](https://github.com/ogcio/govie-ds/commit/085caddfeb107493af49f689b769c3e7a4236ca7))


### Miscellaneous Chores

* **AB#37589:** add `@/` path alias to React and Angular packages ([7ad2861](https://github.com/ogcio/govie-ds/commit/7ad2861c20c4ed2215ba7b153c960b202eb84eca))
* **AB#37589:** align prettier on package.json with release-please ([1b6d1c1](https://github.com/ogcio/govie-ds/commit/1b6d1c119062a8fa0dda3f28153329ee0bf724dc))
* **AB#37589:** apply new prettier in React lib ([1db296a](https://github.com/ogcio/govie-ds/commit/1db296aa8d1e073c6c33520b94f85fc26e03a534))
* **AB#37589:** autofix eslint warnings ([e7a349f](https://github.com/ogcio/govie-ds/commit/e7a349fa57e48e8b2b52062ae78b4000a8d9af08))
* **AB#37589:** enforce `@/` alias via eslint and apply across React src ([fc32d4b](https://github.com/ogcio/govie-ds/commit/fc32d4b1eca1fdf5ad2dd5c9b2c2a32f2b8eb7ae))
* **AB#37589:** update lint staged to use package configs ([f529b5d](https://github.com/ogcio/govie-ds/commit/f529b5d53bc629098840ed86c1fe80eada2cd9e7))
* **Mitosis:** proper post-processing of all Mitosis sources ([a456756](https://github.com/ogcio/govie-ds/commit/a4567566d480aa9163be8fa7736901b1cfab058a))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @ogcio/design-system-tailwind bumped to 1.26.0
    * @ogcio/theme-govie bumped to 1.21.6

## [1.36.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.35.0...react-lib-v1.36.0) (2026-05-05)


### Features

* **AB#36573:** Adding IconButton atom component ([#923](https://github.com/ogcio/govie-ds/issues/923)) ([fdf5a86](https://github.com/ogcio/govie-ds/commit/fdf5a868da7bc3de3ffc7d4df5f3abd808421e88))
* **AB#36951:** Migrate Сontainer to mitosis ([#928](https://github.com/ogcio/govie-ds/issues/928)) ([06ba94a](https://github.com/ogcio/govie-ds/commit/06ba94a14448c3e324d4525d9ea076a4e8243be9))
* **AB#36983:** Add Full Iconography to Mitosis ([#940](https://github.com/ogcio/govie-ds/issues/940)) ([47bc87f](https://github.com/ogcio/govie-ds/commit/47bc87fe94513bf47c4baddc51451fbb581ee0cf))
* **AB#37384:** Add Stack mitosis component ([#932](https://github.com/ogcio/govie-ds/issues/932)) ([f5d6f14](https://github.com/ogcio/govie-ds/commit/f5d6f145d6f19da838c39d29460d5cebc31ff4c7))


### Bug Fixes

* **AB#37363:** add custom Logo width/height to the Footer ([5202eb2](https://github.com/ogcio/govie-ds/commit/5202eb256eceb6f565c52adafb506187c42b9dd6))
* **AB#37363:** update Storybook tests ([9e4fe75](https://github.com/ogcio/govie-ds/commit/9e4fe752c8b7c01c65be695a72a79b5b13353a3c))
* **AB#37384:** fix formatting ([7835e03](https://github.com/ogcio/govie-ds/commit/7835e035a5ea5318633a9006781eb3b0f8eba9cf))
* **AB#37384:** fix Stack legacy behaviour ([2880950](https://github.com/ogcio/govie-ds/commit/288095098f0d7d1c2d8b0a216cff1f9c117a022d))
* **AB#37709:** React button fixes ([#936](https://github.com/ogcio/govie-ds/issues/936)) ([af4e674](https://github.com/ogcio/govie-ds/commit/af4e6746939020f45d8089c90919c0c7f784882a))


### Miscellaneous Chores

* **AB#37519:** bump React package deps and address pnpm audit ([e952464](https://github.com/ogcio/govie-ds/commit/e9524645659e51504ed01199dda98b8f7b2ad650))

## [1.35.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.34.0...react-lib-v1.35.0) (2026-04-21)


### Features

* **AB#35985:** Adding Paragraph mitosis component  ([#907](https://github.com/ogcio/govie-ds/issues/907)) ([aff976f](https://github.com/ogcio/govie-ds/commit/aff976f591579b4eca8bd73f438863b9ec1960a5))
* **AB#35987:** adds &lt;Text/&gt; atom component([#904](https://github.com/ogcio/govie-ds/issues/904)) ([fd08a67](https://github.com/ogcio/govie-ds/commit/fd08a678e698d601ec694b38d62739a105f09f8e))
* **AB#36657:** Adding Button.meta file + updating Button stories  ([#919](https://github.com/ogcio/govie-ds/issues/919)) ([c232014](https://github.com/ogcio/govie-ds/commit/c232014699cdd762582cffbed42e845e3e31f228))
* **AB#36950:** consolidate ESLint configs and update linting setup ([cafa919](https://github.com/ogcio/govie-ds/commit/cafa919b0409ef704c4e6a6426f9677e63861cdf))


### Bug Fixes

* **AB#37034:** add align to legacy paragraph for as="span" ([#917](https://github.com/ogcio/govie-ds/issues/917)) ([bd63dc5](https://github.com/ogcio/govie-ds/commit/bd63dc54a6f7b34963826c2ca554c99176d49387))
* **AB#37355:** fixing dataTestId on button react wrapper ([#930](https://github.com/ogcio/govie-ds/issues/930)) ([3d9d0fa](https://github.com/ogcio/govie-ds/commit/3d9d0fae725af74fb80821e66259f704283a9471))


### Miscellaneous Chores

* **AB#36572:** react dependencies audit ([#922](https://github.com/ogcio/govie-ds/issues/922)) ([8b52836](https://github.com/ogcio/govie-ds/commit/8b52836ebcfe050e1a9c7fe8cff7d48b6361f90d))
* **AB#36665:** adding eslint plugin react-hooks@v7 warn overrides ([#925](https://github.com/ogcio/govie-ds/issues/925)) ([4ecb800](https://github.com/ogcio/govie-ds/commit/4ecb80067560e5dd6b58ccb53a0b134acc0a42d2))
* **AB#36665:** Adding eslint-react-hooks plugin ([#918](https://github.com/ogcio/govie-ds/issues/918)) ([1c85933](https://github.com/ogcio/govie-ds/commit/1c85933b766b1f930880f8fd69ff7d107967fdaa))
* **AB#36665:** run lint for all files ([626f79b](https://github.com/ogcio/govie-ds/commit/626f79b5c51e569e5fa75930855cf8f545881faf))
* **AB#36829:** add extra timeout for flaky tests ([645a140](https://github.com/ogcio/govie-ds/commit/645a140d7c7a7a5d9623c27e84250385293b8983))
* **AB#36829:** update screenshots ([214b2e3](https://github.com/ogcio/govie-ds/commit/214b2e3b7369398684047b4855a2de159fec9039))
* **AB#36829:** upgrade Playwright to v1.59.1 ([806b26a](https://github.com/ogcio/govie-ds/commit/806b26ad87a8d5e52ed2ba0b2381363219366d7a))
* **AB#37102:** strict ESLint rule ([73d3149](https://github.com/ogcio/govie-ds/commit/73d3149ad287f2f2d1c4a578f8ee91ea8654756b))
* **AB#37185:** adjust TS include path for React ([7857d32](https://github.com/ogcio/govie-ds/commit/7857d325275b24ea81119f3ed2f71229248c494d))
* **AB#37185:** standardize TypeScript configs ([3e37cf4](https://github.com/ogcio/govie-ds/commit/3e37cf421a51ae915f692066d1d4dae3c244d0c3))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @ogcio/design-system-tailwind bumped to 1.25.0
    * @ogcio/theme-govie bumped to 1.21.5

## [1.34.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.33.0...react-lib-v1.34.0) (2026-04-03)


### Features

* **AB#36244:** update underline behaviour for all components ([#905](https://github.com/ogcio/govie-ds/issues/905)) ([12ebffb](https://github.com/ogcio/govie-ds/commit/12ebffb0125856cc9aa5b4e6f06fd9eb327cf355))
* **AB#36252:** Upgrade Storybook 10 ([#887](https://github.com/ogcio/govie-ds/issues/887)) ([fa8ddc8](https://github.com/ogcio/govie-ds/commit/fa8ddc8ed4cacbcdf1621ac6349701146531d402))


### Miscellaneous Chores

* **AB#36896:** stabilize Visual Regression ([14fc162](https://github.com/ogcio/govie-ds/commit/14fc162772bd124366f6efbae0962e092f55085d))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @ogcio/design-system-tailwind bumped to 1.24.0

## [1.33.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.32.0...react-lib-v1.33.0) (2026-03-30)


### Features

* **AB#35134:** inline tailwind components  ([#895](https://github.com/ogcio/govie-ds/issues/895)) ([fbce8c7](https://github.com/ogcio/govie-ds/commit/fbce8c74c63738bb3730e447f3b274a4d3343da9))
* **AB#35609:** Replace existing Button with GiButton ([#880](https://github.com/ogcio/govie-ds/issues/880)) ([c87864c](https://github.com/ogcio/govie-ds/commit/c87864c940d2af460aab572cbd0e7b5e0a030c3c))


### Bug Fixes

* **AB#34129:** select drop down toggle bug ([#896](https://github.com/ogcio/govie-ds/issues/896)) ([982e378](https://github.com/ogcio/govie-ds/commit/982e378edf41e85094cff58c3d7afa0f1d296e7f))

## [1.32.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.31.1...react-lib-v1.32.0) (2026-03-24)


### Features

* **AB#33690:** add xl to tyopgraphy schema ([#874](https://github.com/ogcio/govie-ds/issues/874)) ([b6b01ad](https://github.com/ogcio/govie-ds/commit/b6b01ad95d08be0b034698e191045317112d4c60))
* **AB#35609:** add proper EventEmitter to Core Button for Angular ([#894](https://github.com/ogcio/govie-ds/issues/894)) ([8227a73](https://github.com/ogcio/govie-ds/commit/8227a735b47870f96948e283ba6eb363eea182d5))
* **AB#35879:** Add Storybook to Core ([#876](https://github.com/ogcio/govie-ds/issues/876)) ([89a448f](https://github.com/ogcio/govie-ds/commit/89a448f193d32a57feb8dbd58f2f2362d59b6072))
* **AB#35883:** Heading mitosis components ([#893](https://github.com/ogcio/govie-ds/issues/893)) ([7091183](https://github.com/ogcio/govie-ds/commit/7091183dd7fba00cd9852df84472174837143b97))
* **AB#35938:** Converts icons used for Alert to Icons used in Mitosis ([#879](https://github.com/ogcio/govie-ds/issues/879)) ([941a8bd](https://github.com/ogcio/govie-ds/commit/941a8bd02dbe244aba0ba7d02d75b1b8a4811ea1))
* **AB#35948:** add Navigation Icons via Mitosis ([#890](https://github.com/ogcio/govie-ds/issues/890)) ([1cf2d42](https://github.com/ogcio/govie-ds/commit/1cf2d424ad0b87fc311b0662d42c0e3afda18103))


### Miscellaneous Chores

* **AB#36297:** apply Prettier to core generated Components ([1fd4cf2](https://github.com/ogcio/govie-ds/commit/1fd4cf2b87faa26f3522826e9dbee6a20de1bcf0))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @ogcio/design-system-eslint-config bumped to 1.4.0
    * @ogcio/design-system-prettier-config bumped to 1.1.1
    * @ogcio/design-system-tailwind bumped to 1.23.0
    * @ogcio/theme-govie bumped to 1.21.4

## [1.31.1](https://github.com/ogcio/govie-ds/compare/react-lib-v1.31.0...react-lib-v1.31.1) (2026-03-12)


### Bug Fixes

* **AB#36028:** add the Mitosis plugin to normalise SVG attrs to camelCase in React output ([#878](https://github.com/ogcio/govie-ds/issues/878)) ([6ccd52d](https://github.com/ogcio/govie-ds/commit/6ccd52db4e0e4244dcf8aca6ae0c956376ef2333))

## [1.31.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.30.0...react-lib-v1.31.0) (2026-03-10)


### Features

* **AB#35132:** Inline tailwind on static components ([#865](https://github.com/ogcio/govie-ds/issues/865)) ([effb0f3](https://github.com/ogcio/govie-ds/commit/effb0f33ec993a85af7f2a3b5cba5cbba1e141f9))
* **AB#35161:** adding storybook into angular pkg ([#857](https://github.com/ogcio/govie-ds/issues/857)) ([e0b6b7f](https://github.com/ogcio/govie-ds/commit/e0b6b7fd9bdbb00628dacb76b6629db652d9fe9b))
* **AB#35190:** Add InsetText to Mitosis ([#868](https://github.com/ogcio/govie-ds/issues/868)) ([b559aa0](https://github.com/ogcio/govie-ds/commit/b559aa053f98238e880b0b4bf9ff13a21a81d5b2))
* **AB#35201:** Generate logo components in Mitosis ([#863](https://github.com/ogcio/govie-ds/issues/863)) ([45e69ea](https://github.com/ogcio/govie-ds/commit/45e69eae943f0ccd774d2e65f41f14075a30d3d6))
* **AB#35861:** Setting fonts loading in angular ([#873](https://github.com/ogcio/govie-ds/issues/873)) ([6db16c9](https://github.com/ogcio/govie-ds/commit/6db16c9d9482b7d64d814608f0bd4768d0ea60e1))


### Bug Fixes

* **AB#33493:** Blocked aria-hidden warning ([#862](https://github.com/ogcio/govie-ds/issues/862)) ([87ce0b9](https://github.com/ogcio/govie-ds/commit/87ce0b91b90c6de3930c15e3dfff96c23aabc192))
* **AB#33685:** Fixing SelectNext tests ([#858](https://github.com/ogcio/govie-ds/issues/858)) ([acc3ce4](https://github.com/ogcio/govie-ds/commit/acc3ce4cf18eb7d77b9daebed307f2e18bdc0851))
* **AB#35803:** Link underline does not render correctly with noUnderline for descending characters ([#871](https://github.com/ogcio/govie-ds/issues/871)) ([0ddf318](https://github.com/ogcio/govie-ds/commit/0ddf318c99f3026b18cb9b195641a8b84b5e06e8))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @ogcio/design-system-tailwind bumped to 1.22.0

## [1.30.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.29.0...react-lib-v1.30.0) (2026-02-24)


### Features

* **AB#34132:** add @fontsource/lato for self-hosted fonts in React package ([#841](https://github.com/ogcio/govie-ds/issues/841)) ([48c59cf](https://github.com/ogcio/govie-ds/commit/48c59cfd1e5beb097838dd312a26675262b6b533))
* **AB#34132:** adjust Playwright workers to improve CI performance ([#841](https://github.com/ogcio/govie-ds/issues/841)) ([12d87b1](https://github.com/ogcio/govie-ds/commit/12d87b1c20a2ccaefb2a9434478384142a1acfa0))
* **AB#34132:** update visual snapshots for Playwright tests ([#841](https://github.com/ogcio/govie-ds/issues/841)) ([1db0e85](https://github.com/ogcio/govie-ds/commit/1db0e8573023753b57b0eecbe1a30b84b9ebab3b))
* **AB#34770:** Inline non-shared styles for React lib ([#850](https://github.com/ogcio/govie-ds/issues/850)) ([44738e7](https://github.com/ogcio/govie-ds/commit/44738e7511964a4a87dbda862c93e5bca884cdfc))
* **AB#34774:** Mitosis setup ([#852](https://github.com/ogcio/govie-ds/issues/852)) ([0882f18](https://github.com/ogcio/govie-ds/commit/0882f188f6a793a668a6306c056fad6cb6e11b51))
* **AB#34909:** Creating Button component in mitosis ([#854](https://github.com/ogcio/govie-ds/issues/854)) ([e7b4c0d](https://github.com/ogcio/govie-ds/commit/e7b4c0dca36e745764acf767a5e1aaa28a73455e))
* **AB#35163:** Render legend instead of label when htmlFor is omitted ([#853](https://github.com/ogcio/govie-ds/issues/853)) ([d3e72fc](https://github.com/ogcio/govie-ds/commit/d3e72fc61887e42b12e646a0d676c480850e15da))
* **AB#35300:** add Form Icons ([#856](https://github.com/ogcio/govie-ds/issues/856)) ([1ebc3c9](https://github.com/ogcio/govie-ds/commit/1ebc3c9d07bddcd4ffa328ff428a8e6ead2afe02))


### Miscellaneous Chores

* **AB#34666:** Refactor tailwind library ([#844](https://github.com/ogcio/govie-ds/issues/844)) ([b75c0ed](https://github.com/ogcio/govie-ds/commit/b75c0ed1bdd85c57d8ca317aebb672b9a19f3ca3))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @ogcio/design-system-eslint-config bumped to 1.3.0
    * @ogcio/design-system-tailwind bumped to 1.21.3
    * @ogcio/theme-govie bumped to 1.21.3

## [1.29.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.28.0...react-lib-v1.29.0) (2026-02-09)


### Features

* **AB#34350:** Exposing logo assets ([#839](https://github.com/ogcio/govie-ds/issues/839)) ([d01ba27](https://github.com/ogcio/govie-ds/commit/d01ba27847947121714597686be10d021f2461cb))
* **AB#34667:** Adding placeholder utility ([#840](https://github.com/ogcio/govie-ds/issues/840)) ([70974de](https://github.com/ogcio/govie-ds/commit/70974deca0b17543eca171b5937b753726da3f72))

## [1.28.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.27.0...react-lib-v1.28.0) (2026-02-03)


### Features

* **AB#34250:** Removing unnecessary bundles, styles and scripts in Angular example ([#826](https://github.com/ogcio/govie-ds/issues/826)) ([ee81570](https://github.com/ogcio/govie-ds/commit/ee8157052f1d2bc9bc120ef7a48c490b60ee42d5))
* **AB#34418:** add character count component to decouple hint text ([#831](https://github.com/ogcio/govie-ds/issues/831)) ([6ba5746](https://github.com/ogcio/govie-ds/commit/6ba57467a60075ba9f086d491e388580e5f86b89))


### Bug Fixes

* **AB#34328:** update textarea and relevant examples to work with react hook form ([#828](https://github.com/ogcio/govie-ds/issues/828)) ([73c2997](https://github.com/ogcio/govie-ds/commit/73c2997a61b30da1fcafe49b67a73223cf07e871))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @ogcio/theme-govie bumped to 1.21.2

## [1.27.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.26.0...react-lib-v1.27.0) (2026-01-23)


### Features

* **AB#34131:** add font loading using next js and update documentation ([#824](https://github.com/ogcio/govie-ds/issues/824)) ([e557b99](https://github.com/ogcio/govie-ds/commit/e557b996fc5eb0bcc7a09108d96731ef77318ce9))

## [1.26.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.25.1...react-lib-v1.26.0) (2026-01-20)


### Features

* **AB#33495:** Next 16 upgrade with support ([#817](https://github.com/ogcio/govie-ds/issues/817)) ([1dfe66b](https://github.com/ogcio/govie-ds/commit/1dfe66ba926aeb927ac7746048bc927ea90d77ba))


### Bug Fixes

* **AB#33098:** Fix for Header Title ([#823](https://github.com/ogcio/govie-ds/issues/823)) ([cc91d48](https://github.com/ogcio/govie-ds/commit/cc91d488cd4c39a358424b65c55a00b9bbd6469b))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @ogcio/design-system-tailwind bumped to 1.21.2

## [1.25.1](https://github.com/ogcio/govie-ds/compare/react-lib-v1.25.0...react-lib-v1.25.1) (2026-01-09)


### Bug Fixes

* **AB#32926:** fixing data-table story iframe example ([#809](https://github.com/ogcio/govie-ds/issues/809)) ([c03af98](https://github.com/ogcio/govie-ds/commit/c03af9838021acd46609183d56e51978218fb958))
* **AB#33525:** Remove Anchor component usage in header ([#813](https://github.com/ogcio/govie-ds/issues/813)) ([ed26de9](https://github.com/ogcio/govie-ds/commit/ed26de99fa777b38f025f0e92b3b1b1fecd8fe29))
* **AB#33529:** fixes styles for Checkbox and Combobox ([#807](https://github.com/ogcio/govie-ds/issues/807)) ([52186de](https://github.com/ogcio/govie-ds/commit/52186de2d56afb95b005bc41479f12f71af1ad84))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @ogcio/design-system-tailwind bumped to 1.21.1
    * @ogcio/theme-govie bumped to 1.21.1

## [1.25.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.24.0...react-lib-v1.25.0) (2025-12-17)


### Features

* **AB#31990:** adding sidenav SideNavHeading component ([#797](https://github.com/ogcio/govie-ds/issues/797)) ([14821a7](https://github.com/ogcio/govie-ds/commit/14821a7d03fa285cc6da31c237ea79d5c902d04d))
* **AB#33003:** adding BrowserSupport component + docs ([#792](https://github.com/ogcio/govie-ds/issues/792)) ([abdeac9](https://github.com/ogcio/govie-ds/commit/abdeac9b7a488c4cf7f23b9c31237e86d4591e1a))
* **AB#33275:** updating product name to Government of Ireland ([#800](https://github.com/ogcio/govie-ds/issues/800)) ([a8cb21c](https://github.com/ogcio/govie-ds/commit/a8cb21c34d060b72bd778632d7d5caa0bd7efa45))


### Bug Fixes

* **AB#33321:** sync behaviour for SelectNext enableSearch=true  ([#796](https://github.com/ogcio/govie-ds/issues/796)) ([94c7353](https://github.com/ogcio/govie-ds/commit/94c73532c9eb7370e91addb7ebecf5a79815fe4a))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @ogcio/design-system-prettier-config bumped to 1.1.0
    * @ogcio/design-system-tailwind bumped to 1.21.0
    * @ogcio/theme-govie bumped to 1.21.0

## [1.24.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.23.0...react-lib-v1.24.0) (2025-12-02)


### Features

* **AB#31989:** Adding Tag small size + fixes ([#784](https://github.com/ogcio/govie-ds/issues/784)) ([37b3778](https://github.com/ogcio/govie-ds/commit/37b3778267813816a44de1d3b120902f9e31b60c))


### Bug Fixes

* **AB#32351:** sync accordion with Figma + Icon refactoring ([#787](https://github.com/ogcio/govie-ds/issues/787)) ([674dd98](https://github.com/ogcio/govie-ds/commit/674dd9892c6de9af89775757a85ee7b560753670))
* **AB#33037:** SelectNext - select item with Enter key ([#785](https://github.com/ogcio/govie-ds/issues/785)) ([d917b93](https://github.com/ogcio/govie-ds/commit/d917b93be03e131138fa2302874b128706645b73))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @ogcio/design-system-tailwind bumped to 1.20.0
    * @ogcio/theme-govie bumped to 1.20.0

## [1.23.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.22.1...react-lib-v1.23.0) (2025-11-25)


### Features

* **AB#32875:** export all DataTable components for the public usage ([#779](https://github.com/ogcio/govie-ds/issues/779)) ([30f33d0](https://github.com/ogcio/govie-ds/commit/30f33d0ef808ad4c2708146b33912cc916985321))


### Bug Fixes

* **AB#31986:** Sync Pagination with Figma  ([#777](https://github.com/ogcio/govie-ds/issues/777)) ([997765f](https://github.com/ogcio/govie-ds/commit/997765f7349dba083795b824d1e723c9a8e642f9))
* **AB#32631:** Select and Autocomplete Keyboard events ([#775](https://github.com/ogcio/govie-ds/issues/775)) ([55bcd21](https://github.com/ogcio/govie-ds/commit/55bcd2132c97451ba4177a65afcab59cb116621b))
* **AB#32925:** disable browser-support banner plugin ([#781](https://github.com/ogcio/govie-ds/issues/781)) ([2561179](https://github.com/ogcio/govie-ds/commit/25611790a46223c45caa557ae7a96fee45d465cc))
* **AB#32936:** Fix CardNext component to remove React render warning ([#783](https://github.com/ogcio/govie-ds/issues/783)) ([4be3a27](https://github.com/ogcio/govie-ds/commit/4be3a27045bc91f29f9c007f35e02c0a17b2c8f8))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @ogcio/design-system-tailwind bumped to 1.19.0
    * @ogcio/theme-govie bumped to 1.19.0

## [1.22.1](https://github.com/ogcio/govie-ds/compare/react-lib-v1.22.0...react-lib-v1.22.1) (2025-11-18)


### Bug Fixes

* **AB#31988:** Sync Tabs component with Figma + fixes ([#771](https://github.com/ogcio/govie-ds/issues/771)) ([dacd35e](https://github.com/ogcio/govie-ds/commit/dacd35eb934cca6c229108d6618f1a0e33d4fa23))
* update cursor style for input radio and checkbox AB[#32553](https://github.com/ogcio/govie-ds/issues/32553) ([#774](https://github.com/ogcio/govie-ds/issues/774)) ([1609b4f](https://github.com/ogcio/govie-ds/commit/1609b4f1e150eea5247970124fbcfed192bb6847))
* update data table filter with date range options AB[#32015](https://github.com/ogcio/govie-ds/issues/32015) ([#765](https://github.com/ogcio/govie-ds/issues/765)) ([d6454a1](https://github.com/ogcio/govie-ds/commit/d6454a131204d5cd966c3341f76e6b229e6ca46c))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @ogcio/design-system-tailwind bumped to 1.18.0
    * @ogcio/theme-govie bumped to 1.18.0

## [1.22.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.21.0...react-lib-v1.22.0) (2025-11-10)


### Features

* Add "showIcon" prop on Alert and Toast components AB[#31979](https://github.com/ogcio/govie-ds/issues/31979) ([#760](https://github.com/ogcio/govie-ds/issues/760)) ([9b8b4d3](https://github.com/ogcio/govie-ds/commit/9b8b4d3591abbb9d87d1bb35503c55f308b147e8))


### Bug Fixes

* Drawer close button size + padding AB[#31980](https://github.com/ogcio/govie-ds/issues/31980) ([#761](https://github.com/ogcio/govie-ds/issues/761)) ([843eb61](https://github.com/ogcio/govie-ds/commit/843eb61e700999103863b8222c9e0499fcf7d89d))
* FormField fixes AB[#31983](https://github.com/ogcio/govie-ds/issues/31983) ([#764](https://github.com/ogcio/govie-ds/issues/764)) ([84aafa6](https://github.com/ogcio/govie-ds/commit/84aafa665a2072c9cba7ba07a90dad0220ada1ce))
* Popover padding AB[#31991](https://github.com/ogcio/govie-ds/issues/31991) ([#767](https://github.com/ogcio/govie-ds/issues/767)) ([1b9cf6d](https://github.com/ogcio/govie-ds/commit/1b9cf6da9c2162e70b416c876867b1819f7a9153))
* Remove large link size AB[#31984](https://github.com/ogcio/govie-ds/issues/31984) ([#766](https://github.com/ogcio/govie-ds/issues/766)) ([f3cc31d](https://github.com/ogcio/govie-ds/commit/f3cc31df5af9a3ae439bcf92348f3c943b4dde89))
* Remove large size for checkbox AB[#31981](https://github.com/ogcio/govie-ds/issues/31981) ([#762](https://github.com/ogcio/govie-ds/issues/762)) ([c0eea04](https://github.com/ogcio/govie-ds/commit/c0eea04dcf8fa1a40379660e71b39478657adc64))
* Sync SelectNext with Figma  + Form submit fix AB[#31987](https://github.com/ogcio/govie-ds/issues/31987) ([#769](https://github.com/ogcio/govie-ds/issues/769)) ([8b6fd69](https://github.com/ogcio/govie-ds/commit/8b6fd69eab10f67dfd5424228a0c3aa795b1355b))
* update drawer docs story starts open issue AB[#32437](https://github.com/ogcio/govie-ds/issues/32437) ([#770](https://github.com/ogcio/govie-ds/issues/770)) ([eb94c0c](https://github.com/ogcio/govie-ds/commit/eb94c0c3ce43ac1aa048f5e7d0ec4a97e17a50fd))
* update modal docs story starts open issue AB[#31985](https://github.com/ogcio/govie-ds/issues/31985) ([#768](https://github.com/ogcio/govie-ds/issues/768)) ([b06f017](https://github.com/ogcio/govie-ds/commit/b06f017888cb78f509a8ef2df7e85ae04115c471))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @ogcio/design-system-tailwind bumped to 1.17.1

## [1.21.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.20.0...react-lib-v1.21.0) (2025-10-30)


### Features

* Card new properties + storybook AB[#31688](https://github.com/ogcio/govie-ds/issues/31688) ([#752](https://github.com/ogcio/govie-ds/issues/752)) ([30817c2](https://github.com/ogcio/govie-ds/commit/30817c2f137ef920e49cea7891d1c3cd68944841))
* SummaryList sync with figma AB[#31702](https://github.com/ogcio/govie-ds/issues/31702) ([#750](https://github.com/ogcio/govie-ds/issues/750)) ([6f48f03](https://github.com/ogcio/govie-ds/commit/6f48f0328826b04612c00f1f119f084f04990cff))


### Bug Fixes

* Header sotorybook fixes ([#753](https://github.com/ogcio/govie-ds/issues/753)) ([7f25841](https://github.com/ogcio/govie-ds/commit/7f25841386bd72f1c6bc85b7044fa79a6df4e975))
* Remove large size for Input Radio AB[#31982](https://github.com/ogcio/govie-ds/issues/31982) ([#759](https://github.com/ogcio/govie-ds/issues/759)) ([23abeb0](https://github.com/ogcio/govie-ds/commit/23abeb03ffca2dc5fe454283d17727e6f6131529))
* update select next styling AB[#32030](https://github.com/ogcio/govie-ds/issues/32030) ([#757](https://github.com/ogcio/govie-ds/issues/757)) ([cb1de1b](https://github.com/ogcio/govie-ds/commit/cb1de1ba4141344691a71b912058e3e237daffb2))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @ogcio/design-system-tailwind bumped to 1.17.0

## [1.20.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.19.0...react-lib-v1.20.0) (2025-10-17)


### Features

* Header composable AB[#31481](https://github.com/ogcio/govie-ds/issues/31481) ([#747](https://github.com/ogcio/govie-ds/issues/747)) ([0603a3c](https://github.com/ogcio/govie-ds/commit/0603a3cadd0920ec2aa5a6cbe032bf591b7bafbb))


### Bug Fixes

* add input checkbox and radio label as children AB[#31859](https://github.com/ogcio/govie-ds/issues/31859) ([#751](https://github.com/ogcio/govie-ds/issues/751)) ([11e3fe7](https://github.com/ogcio/govie-ds/commit/11e3fe7bcee033accb303828023f4716216b2e29))
* add link icon AB[#31692](https://github.com/ogcio/govie-ds/issues/31692) ([#748](https://github.com/ogcio/govie-ds/issues/748)) ([9cf910a](https://github.com/ogcio/govie-ds/commit/9cf910a6d3de38079a40e4fec779102f7f71e8bd))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @ogcio/design-system-tailwind bumped to 1.16.0

## [1.19.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.18.1...react-lib-v1.19.0) (2025-10-06)


### Features

* Browser check AB[#29609](https://github.com/ogcio/govie-ds/issues/29609) ([#737](https://github.com/ogcio/govie-ds/issues/737)) ([11d8ae3](https://github.com/ogcio/govie-ds/commit/11d8ae3d2074357c014b1d64b2ba5b56df5a5cb6))


### Bug Fixes

* update Alert classes without Title AB[#31522](https://github.com/ogcio/govie-ds/issues/31522) ([#745](https://github.com/ogcio/govie-ds/issues/745)) ([8eef8ad](https://github.com/ogcio/govie-ds/commit/8eef8adcd6df911b5fcb7db475a993fc21d7c754))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @ogcio/design-system-tailwind bumped to 1.15.2

## [1.18.1](https://github.com/ogcio/govie-ds/compare/react-lib-v1.18.0...react-lib-v1.18.1) (2025-10-01)


### Bug Fixes

* add custom label to close button in menu item AB[#31528](https://github.com/ogcio/govie-ds/issues/31528) ([#741](https://github.com/ogcio/govie-ds/issues/741)) ([6af9260](https://github.com/ogcio/govie-ds/commit/6af92607c3b5d4db3f5bc9f240afa95e3f815c6d))
* update data table footer and header with styling improvements AB[#31357](https://github.com/ogcio/govie-ds/issues/31357) ([#738](https://github.com/ogcio/govie-ds/issues/738)) ([5af5050](https://github.com/ogcio/govie-ds/commit/5af5050c39836a72f8ffdc481553b60711e4eebb))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @ogcio/design-system-tailwind bumped to 1.15.1

## [1.18.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.17.2...react-lib-v1.18.0) (2025-09-23)


### Features

* Score Select sync with Figma AB[#30961](https://github.com/ogcio/govie-ds/issues/30961) ([#729](https://github.com/ogcio/govie-ds/issues/729)) ([15a9ca3](https://github.com/ogcio/govie-ds/commit/15a9ca33be9e6fba73aeb7043d06119e506e9757))


### Bug Fixes

* add data table column size for td and th AB[#30959](https://github.com/ogcio/govie-ds/issues/30959) ([#728](https://github.com/ogcio/govie-ds/issues/728)) ([5bd4374](https://github.com/ogcio/govie-ds/commit/5bd4374c7de3bcb9a5f68786e3b21eb03ad3ee7d))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @ogcio/design-system-tailwind bumped to 1.15.0
    * @ogcio/theme-govie bumped to 1.7.1

## [1.17.2](https://github.com/ogcio/govie-ds/compare/react-lib-v1.17.1...react-lib-v1.17.2) (2025-09-22)


### Bug Fixes

* ProgressStepper align stepStates naming and behaviour AB[#31191](https://github.com/ogcio/govie-ds/issues/31191) ([#726](https://github.com/ogcio/govie-ds/issues/726)) ([1fa31dc](https://github.com/ogcio/govie-ds/commit/1fa31dc86606a7ca448c19632b424b89113b4b4d))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @ogcio/design-system-tailwind bumped to 1.14.3

## [1.17.1](https://github.com/ogcio/govie-ds/compare/react-lib-v1.17.0...react-lib-v1.17.1) (2025-09-15)


### Bug Fixes

* Fix for dismissible warning variant + adding className property AB[#31076](https://github.com/ogcio/govie-ds/issues/31076) ([#719](https://github.com/ogcio/govie-ds/issues/719)) ([9a924b1](https://github.com/ogcio/govie-ds/commit/9a924b12f31ac66c0f6dd132cba5c4c143a51621))
* Modal className in body + aria attributes AB[#31075](https://github.com/ogcio/govie-ds/issues/31075) ([#718](https://github.com/ogcio/govie-ds/issues/718)) ([2b536b2](https://github.com/ogcio/govie-ds/commit/2b536b2efd386cad8cd64b36171a0013b18c7c44))
* Modal overlay click a11y issue AB[#31075](https://github.com/ogcio/govie-ds/issues/31075) ([#721](https://github.com/ogcio/govie-ds/issues/721)) ([8f62ae4](https://github.com/ogcio/govie-ds/commit/8f62ae4644b981c216ccba372c38e5a1b62e9a42))


### Miscellaneous Chores

* Clean up test suite AB[#30853](https://github.com/ogcio/govie-ds/issues/30853) ([#717](https://github.com/ogcio/govie-ds/issues/717)) ([b16a8c6](https://github.com/ogcio/govie-ds/commit/b16a8c65c9a075e6110360bc880c8ec5b11ec3e7))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @ogcio/design-system-tailwind bumped to 1.14.2

## [1.17.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.16.0...react-lib-v1.17.0) (2025-09-11)


### Features

* add data grid filter options AB[#30385](https://github.com/ogcio/govie-ds/issues/30385) ([#706](https://github.com/ogcio/govie-ds/issues/706)) ([073a0e6](https://github.com/ogcio/govie-ds/commit/073a0e6d29b8dc56220e99885104cf428d132fe8))
* data grid - selected rows banner AB[#30647](https://github.com/ogcio/govie-ds/issues/30647) ([#712](https://github.com/ogcio/govie-ds/issues/712)) ([696a37a](https://github.com/ogcio/govie-ds/commit/696a37ac9e9aef2560dd468be47e9db5492966de))


### Bug Fixes

* Breadcrums on mobile AB[#30766](https://github.com/ogcio/govie-ds/issues/30766) ([#710](https://github.com/ogcio/govie-ds/issues/710)) ([3f8e421](https://github.com/ogcio/govie-ds/commit/3f8e421e092774343295cc2853285e4a0b83ce3e))
* rename data grid to data table AB[#30858](https://github.com/ogcio/govie-ds/issues/30858) ([#716](https://github.com/ogcio/govie-ds/issues/716)) ([88f62a3](https://github.com/ogcio/govie-ds/commit/88f62a3084bf65e5283c11f5773b9bd52990a434))


### Miscellaneous Chores

* make test fake data static ([38f127d](https://github.com/ogcio/govie-ds/commit/38f127d14906eca57bc4fdcbdf34395a6bab45fb))
* Removing warnings AB[#30207](https://github.com/ogcio/govie-ds/issues/30207) ([#708](https://github.com/ogcio/govie-ds/issues/708)) ([61e00c5](https://github.com/ogcio/govie-ds/commit/61e00c5900efbad9dcd7d122b77335303530473b))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @ogcio/design-system-tailwind bumped to 1.14.1

## [1.16.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.15.3...react-lib-v1.16.0) (2025-09-01)


### Features

* Drawer sync with Figma AB[#30653](https://github.com/ogcio/govie-ds/issues/30653) ([#705](https://github.com/ogcio/govie-ds/issues/705)) ([585281b](https://github.com/ogcio/govie-ds/commit/585281b5c49f4ff16138c7355046544031b7056f))
* Header light theme AB[#30232](https://github.com/ogcio/govie-ds/issues/30232) ([#676](https://github.com/ogcio/govie-ds/issues/676)) ([68d66c8](https://github.com/ogcio/govie-ds/commit/68d66c8ec6a74b8241df41ce50052049f71545c9))
* Phasebanner component sync with Figma AB[#30646](https://github.com/ogcio/govie-ds/issues/30646) ([#703](https://github.com/ogcio/govie-ds/issues/703)) ([75d986f](https://github.com/ogcio/govie-ds/commit/75d986ffcef1ea45e8ee47d76404730e5f70af60))


### Bug Fixes

* add table with no border AB[#30709](https://github.com/ogcio/govie-ds/issues/30709) ([#704](https://github.com/ogcio/govie-ds/issues/704)) ([42743be](https://github.com/ogcio/govie-ds/commit/42743beaf8ca77d6c2646e30f49955ad2c182375))
* close modal on escape key AB[#30184](https://github.com/ogcio/govie-ds/issues/30184) ([#698](https://github.com/ogcio/govie-ds/issues/698)) ([0ae3c2d](https://github.com/ogcio/govie-ds/commit/0ae3c2da9f8696bbdab389c5c013931c185c7db7))
* SelectNext placeholder and autocomplete="off" AB[#30655](https://github.com/ogcio/govie-ds/issues/30655) ([#702](https://github.com/ogcio/govie-ds/issues/702)) ([2f83fae](https://github.com/ogcio/govie-ds/commit/2f83fae8d2d08f4ac926bb2050ed184046966c8a))
* update data grid pagination with select AB[#30388](https://github.com/ogcio/govie-ds/issues/30388) ([#696](https://github.com/ogcio/govie-ds/issues/696)) ([fa27d21](https://github.com/ogcio/govie-ds/commit/fa27d212a8223f9adde987286e38709095b1c45f))


### Miscellaneous Chores

* Add pre-commit lint-staged and typecheck AB[#30206](https://github.com/ogcio/govie-ds/issues/30206) ([#678](https://github.com/ogcio/govie-ds/issues/678)) ([d787533](https://github.com/ogcio/govie-ds/commit/d787533675ea6484eda00c6e26d753047806d932))
* Adding form input tests with HRF AB[#30236](https://github.com/ogcio/govie-ds/issues/30236) ([#699](https://github.com/ogcio/govie-ds/issues/699)) ([734640e](https://github.com/ogcio/govie-ds/commit/734640e5d3ac33a38d104769611f81998a4783f6))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @ogcio/design-system-tailwind bumped to 1.14.0

## [1.15.3](https://github.com/ogcio/govie-ds/compare/react-lib-v1.15.2...react-lib-v1.15.3) (2025-08-22)

### Bug Fixes

- add missing position styling and associated tests for Toast AB[#30509](https://github.com/ogcio/govie-ds/issues/30509) ([#690](https://github.com/ogcio/govie-ds/issues/690)) ([faec8f7](https://github.com/ogcio/govie-ds/commit/faec8f79594ddbb1d5919d514f7b6632965576e5))
- Popover scroll AB[#30512](https://github.com/ogcio/govie-ds/issues/30512) ([#693](https://github.com/ogcio/govie-ds/issues/693)) ([93fdf54](https://github.com/ogcio/govie-ds/commit/93fdf54de1c25211a236df57196c9d8828d8038e))
- SelectNext placeholder and adding id prop AB[#30571](https://github.com/ogcio/govie-ds/issues/30571) ([#697](https://github.com/ogcio/govie-ds/issues/697)) ([6be0ad3](https://github.com/ogcio/govie-ds/commit/6be0ad388dc4d27c81ee26e0f50c6e478c724c51))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @ogcio/design-system-tailwind bumped to 1.13.4

## [1.15.2](https://github.com/ogcio/govie-ds/compare/react-lib-v1.15.1...react-lib-v1.15.2) (2025-08-19)

### Bug Fixes

- add progress stepper step states AB[#30471](https://github.com/ogcio/govie-ds/issues/30471) ([#687](https://github.com/ogcio/govie-ds/issues/687)) ([e69d0ac](https://github.com/ogcio/govie-ds/commit/e69d0ac9d4559372a502db4b3da8ecaac9129cc2))
- Modal aria-hidden console warning AB[#30472](https://github.com/ogcio/govie-ds/issues/30472) ([#688](https://github.com/ogcio/govie-ds/issues/688)) ([c45fb27](https://github.com/ogcio/govie-ds/commit/c45fb27168a28f8c28b5353c55a79893dcb523c8))
- SelectNext with react-hook-forms AB[#30473](https://github.com/ogcio/govie-ds/issues/30473) ([#685](https://github.com/ogcio/govie-ds/issues/685)) ([6a1ddbd](https://github.com/ogcio/govie-ds/commit/6a1ddbdc803c690f84c97a82d590224434239f60))
- toggle menu label visibility ([#682](https://github.com/ogcio/govie-ds/issues/682)) ([4bcf99b](https://github.com/ogcio/govie-ds/commit/4bcf99bf83bf10878500eb6be2e3833fd285961d))
- update input text component to accept react node for icon start/end ([#683](https://github.com/ogcio/govie-ds/issues/683)) ([10e3e19](https://github.com/ogcio/govie-ds/commit/10e3e1953e4c02f827242af34c1703a8d0c7d469))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @ogcio/design-system-tailwind bumped to 1.13.3

## [1.15.1](https://github.com/ogcio/govie-ds/compare/react-lib-v1.15.0...react-lib-v1.15.1) (2025-08-13)

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @ogcio/design-system-tailwind bumped to 1.13.2

## [1.15.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.14.0...react-lib-v1.15.0) (2025-08-12)

### Features

- add data grid header with slots AB[#30128](https://github.com/ogcio/govie-ds/issues/30128) ([#677](https://github.com/ogcio/govie-ds/issues/677)) ([80e3a90](https://github.com/ogcio/govie-ds/commit/80e3a9016111f4bc98c86ab179a191ac90511240))
- add three slot table footer AB[#30127](https://github.com/ogcio/govie-ds/issues/30127) ([#670](https://github.com/ogcio/govie-ds/issues/670)) ([dbee0fc](https://github.com/ogcio/govie-ds/commit/dbee0fc551ea7cb26673bbb4776d45d5a5666789))

### Bug Fixes

- Show Header Slot on click ([#674](https://github.com/ogcio/govie-ds/issues/674)) ([19efd5c](https://github.com/ogcio/govie-ds/commit/19efd5c21600cbc726544fc4acd534430a2b55c2))

### Miscellaneous Chores

- snapshot testing ([#668](https://github.com/ogcio/govie-ds/issues/668)) ([29974d0](https://github.com/ogcio/govie-ds/commit/29974d0c820296f4fb5fe268e369d9ef697f871b))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @ogcio/design-system-tailwind bumped to 1.13.1

## [1.14.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.13.0...react-lib-v1.14.0) (2025-08-06)

### Features

- Sync Tabs component with Figma ([#669](https://github.com/ogcio/govie-ds/issues/669)) ([30db276](https://github.com/ogcio/govie-ds/commit/30db276eacabc83bdf0510bdb6ac0b0f7d62f0ef))

### Bug Fixes

- Autocomplete and SelectNext with RHF ([#671](https://github.com/ogcio/govie-ds/issues/671)) ([10832b7](https://github.com/ogcio/govie-ds/commit/10832b772691afd4546a9277da4cc122d48e7647))
- SelectMenu height + Autocomplete SelectGroupOption ([#665](https://github.com/ogcio/govie-ds/issues/665)) ([48d5216](https://github.com/ogcio/govie-ds/commit/48d5216e69b5d1c594a377c43d9bc765b2d4af6e))
- update icon button default type ([#673](https://github.com/ogcio/govie-ds/issues/673)) ([cfc050d](https://github.com/ogcio/govie-ds/commit/cfc050d1156b6c378f01c7dc7f6bbdc8bbc013c4))
- update modal for server side app and documentation structure ([#666](https://github.com/ogcio/govie-ds/issues/666)) ([9b50855](https://github.com/ogcio/govie-ds/commit/9b508551ebcbf41fa684b6bd3cf035e36fdbd810))
- update textarea for react hook form ([#672](https://github.com/ogcio/govie-ds/issues/672)) ([fd2c219](https://github.com/ogcio/govie-ds/commit/fd2c219c62803ea57c0bf800c3156dd829a57e85))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @ogcio/design-system-tailwind bumped to 1.13.0
    - @ogcio/theme-govie bumped to 1.7.0

## [1.13.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.12.4...react-lib-v1.13.0) (2025-07-29)

### Features

- add table pagination to tanstack ([#660](https://github.com/ogcio/govie-ds/issues/660)) ([059f798](https://github.com/ogcio/govie-ds/commit/059f798bdee586a26ac06d704366dfa064743316))
- Adding Checkbox indeterminate state ([#651](https://github.com/ogcio/govie-ds/issues/651)) ([73b7da6](https://github.com/ogcio/govie-ds/commit/73b7da6821769d5cf4a6e7a3f9d207cd95a666fc))
- Data Grid Row, Cell and Header ([#643](https://github.com/ogcio/govie-ds/issues/643)) ([4d81855](https://github.com/ogcio/govie-ds/commit/4d818557b1058f860ee03cf9bde199c1d324558d))

### Bug Fixes

- a11y compliance ([#652](https://github.com/ogcio/govie-ds/issues/652)) ([9cff47d](https://github.com/ogcio/govie-ds/commit/9cff47d996c049f89076ab3ecd1e67f74fa53f9f))
- Autocomplete Component ([#661](https://github.com/ogcio/govie-ds/issues/661)) ([c8d6183](https://github.com/ogcio/govie-ds/commit/c8d61839e7b5967b294533d90e6e84b3710b427c))
- Modal accessibility and focus behavior ([#654](https://github.com/ogcio/govie-ds/issues/654)) ([68f0ede](https://github.com/ogcio/govie-ds/commit/68f0edec21f96945bee69501c4614e3e7c846aa8))
- update form field overflow issue on x axis ([#659](https://github.com/ogcio/govie-ds/issues/659)) ([1d11011](https://github.com/ogcio/govie-ds/commit/1d110111ce3981cc32c44b2502c38e79bbebf66f))
- update header translation and associated doc fixes for i18n keys ([#657](https://github.com/ogcio/govie-ds/issues/657)) ([d01b451](https://github.com/ogcio/govie-ds/commit/d01b45149b230893a5c038d754b20dbb5be4922d))
- update InputRadio, InputCheckbox, SelectNext and TextArea with controlled props ([#653](https://github.com/ogcio/govie-ds/issues/653)) ([7512072](https://github.com/ogcio/govie-ds/commit/75120726941fd5733e09f722da4e78cff2a48e9d))

### Miscellaneous Chores

- fix tests ([5a0715b](https://github.com/ogcio/govie-ds/commit/5a0715b0581e00954ff5a023050058bd61996230))
- lint fixes ([cdc1ea2](https://github.com/ogcio/govie-ds/commit/cdc1ea2a4a9f345495246a699cf6657b959a4022))
- remove nx ([#656](https://github.com/ogcio/govie-ds/issues/656)) ([8fb1cbd](https://github.com/ogcio/govie-ds/commit/8fb1cbdc69b1b21d8bb4408837ba334d23303fe3))
- update input files for lint errors ([#655](https://github.com/ogcio/govie-ds/issues/655)) ([07a97dd](https://github.com/ogcio/govie-ds/commit/07a97dde13be722c2cfa37a95f6618f87391b63f))
- upgrade to sb 9 ([#658](https://github.com/ogcio/govie-ds/issues/658)) ([84e6481](https://github.com/ogcio/govie-ds/commit/84e6481d5b675164995992e00bab366cc66ae4c5))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @ogcio/design-system-eslint-config bumped to 1.2.6
    - @ogcio/design-system-prettier-config bumped to 1.0.6
    - @ogcio/design-system-tailwind bumped to 1.12.0
    - @ogcio/theme-govie bumped to 1.6.0

## [1.12.4](https://github.com/ogcio/govie-ds/compare/react-lib-v1.12.3...react-lib-v1.12.4) (2025-07-15)

### Bug Fixes

- form-field missing props ([#647](https://github.com/ogcio/govie-ds/issues/647)) ([f1bf1ce](https://github.com/ogcio/govie-ds/commit/f1bf1ce753966b3d2cde4a1620edcf12fca46bb4))

## [1.12.3](https://github.com/ogcio/govie-ds/compare/react-lib-v1.12.2...react-lib-v1.12.3) (2025-07-14)

### Bug Fixes

- Adding back classname in FormFieldBase ([#645](https://github.com/ogcio/govie-ds/issues/645)) ([137d933](https://github.com/ogcio/govie-ds/commit/137d933e26d49b2c545f4db439f1cc3c2991026f))

### Miscellaneous Chores

- update form field usage with composable APIs ([#638](https://github.com/ogcio/govie-ds/issues/638)) ([8aed676](https://github.com/ogcio/govie-ds/commit/8aed67609e286c579c66b553b17f3dbdd8d3368a))

## [1.12.2](https://github.com/ogcio/govie-ds/compare/react-lib-v1.12.1...react-lib-v1.12.2) (2025-07-09)

### Bug Fixes

- add forward ref to input password ([#640](https://github.com/ogcio/govie-ds/issues/640)) ([63c64b3](https://github.com/ogcio/govie-ds/commit/63c64b322d87f7dbbb90e51a44715f8f27533571))

## [1.12.1](https://github.com/ogcio/govie-ds/compare/react-lib-v1.12.0...react-lib-v1.12.1) (2025-07-08)

### Bug Fixes

- remove dep with design-system-tokens ([f7eb0fd](https://github.com/ogcio/govie-ds/commit/f7eb0fde86d816d27f305651fb2c9d196d44df19))

### Miscellaneous Chores

- fix flaky test ([c3b5d30](https://github.com/ogcio/govie-ds/commit/c3b5d30b7dcaa5a394f95e20faed97b28ebf411d))
- fix flaky test ([940a956](https://github.com/ogcio/govie-ds/commit/940a956d9ab83e7dbc7a41efbcaf1767b495c768))

## [1.12.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.11.3...react-lib-v1.12.0) (2025-07-08)

### Features

- add composable form field component ([#635](https://github.com/ogcio/govie-ds/issues/635)) ([6434eed](https://github.com/ogcio/govie-ds/commit/6434eedde43599b0202be41b5c66fcc4b8ae22c6))
- Popover (html) + SelectNext (html) ([#621](https://github.com/ogcio/govie-ds/issues/621)) ([72da4e9](https://github.com/ogcio/govie-ds/commit/72da4e92830f28871f3a43d17ee04771e298d7bc))

### Bug Fixes

- add "use client" for form-field ([25da21e](https://github.com/ogcio/govie-ds/commit/25da21e6cd7a25dac3c2b6db07c2772c0b45e366))
- Exporting SelectNext ([#632](https://github.com/ogcio/govie-ds/issues/632)) ([2e38e5e](https://github.com/ogcio/govie-ds/commit/2e38e5e7e3e057efce0cf3f565d175d1041d3167))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @ogcio/design-system-tailwind bumped to 1.11.0

## [1.11.3](https://github.com/ogcio/govie-ds/compare/react-lib-v1.11.2...react-lib-v1.11.3) (2025-07-04)

### Bug Fixes

- reduce bundle size ([#630](https://github.com/ogcio/govie-ds/issues/630)) ([ad0dbfe](https://github.com/ogcio/govie-ds/commit/ad0dbfe0ab744b12409036113fb781b372b601ae))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @ogcio/design-system-tailwind bumped to 1.10.3
    - @ogcio/theme-govie bumped to 1.5.3

## [1.11.2](https://github.com/ogcio/govie-ds/compare/react-lib-v1.11.1...react-lib-v1.11.2) (2025-07-04)

### Bug Fixes

- import organization ([6a0ed49](https://github.com/ogcio/govie-ds/commit/6a0ed497a55a6807672c3f594ae067f4d252b427))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @ogcio/design-system-tailwind bumped to 1.10.2
    - @ogcio/theme-govie bumped to 1.5.2

## [1.11.1](https://github.com/ogcio/govie-ds/compare/react-lib-v1.11.0...react-lib-v1.11.1) (2025-07-03)

### Bug Fixes

- remove design-system-tokens dependency ([#625](https://github.com/ogcio/govie-ds/issues/625)) ([30856e6](https://github.com/ogcio/govie-ds/commit/30856e68d4a5c11aa76b0bb0bbc7607d4d38a884))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @ogcio/design-system-tailwind bumped to 1.10.1
    - @ogcio/theme-govie bumped to 1.5.1

## [1.11.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.10.1...react-lib-v1.11.0) (2025-07-03)

### Features

- Accept custom link in components ([#517](https://github.com/ogcio/govie-ds/issues/517)) ([da6d0e0](https://github.com/ogcio/govie-ds/commit/da6d0e07a407b95e8078588c069a90e72706b4d1))
- add button group component ([#518](https://github.com/ogcio/govie-ds/issues/518)) ([de6aed4](https://github.com/ogcio/govie-ds/commit/de6aed4a9660252f00990bed09b76c214082cd45))
- add score select component ([#525](https://github.com/ogcio/govie-ds/issues/525)) ([11ab372](https://github.com/ogcio/govie-ds/commit/11ab3728f10ab01d7c86e864946c71a0e03526e4))
- Add side navigation component to React and HTML library ([#540](https://github.com/ogcio/govie-ds/issues/540)) ([30cd784](https://github.com/ogcio/govie-ds/commit/30cd78491ff2a862d8557514acf427cbb014dede))
- Adding feedback form in docs ([#527](https://github.com/ogcio/govie-ds/issues/527)) ([afc68d5](https://github.com/ogcio/govie-ds/commit/afc68d5869e9169525f5eb4afaabc75d76b98dd4))
- Adding number indicator on Progress Stepper component ([#486](https://github.com/ogcio/govie-ds/issues/486)) ([23297b7](https://github.com/ogcio/govie-ds/commit/23297b7b4befc216ef76488e103d965c98b45fcf))
- Adding utilitySlot in Header component ([#514](https://github.com/ogcio/govie-ds/issues/514)) ([794d9b7](https://github.com/ogcio/govie-ds/commit/794d9b75ede7f35a60464609096ce5971b5a7754))
- Autocomplete component + Breadcrumbs docs ([#596](https://github.com/ogcio/govie-ds/issues/596)) ([aec27b7](https://github.com/ogcio/govie-ds/commit/aec27b7ccf227075f8a20a31e1b9e14f12740d23))
- Composable Card component ([#578](https://github.com/ogcio/govie-ds/issues/578)) ([0586c8f](https://github.com/ogcio/govie-ds/commit/0586c8faf2908a5029eed2aebcc31c7be7c048fe))
- Label, Hint and Error supports rich content ([#604](https://github.com/ogcio/govie-ds/issues/604)) ([bc9503b](https://github.com/ogcio/govie-ds/commit/bc9503b6df37ae15715a72204a25fa547cb27405))
- Modal component sync with Figma ([#480](https://github.com/ogcio/govie-ds/issues/480)) ([d83ff0c](https://github.com/ogcio/govie-ds/commit/d83ff0cb6969c05a5e9210b4b01afd2b186e5ef8))
- Progress Stepper improvements ([#569](https://github.com/ogcio/govie-ds/issues/569)) ([4931b46](https://github.com/ogcio/govie-ds/commit/4931b46f9241f4c1971855fb853be6766b25ea1b))
- SelectNext + Popover components ([#590](https://github.com/ogcio/govie-ds/issues/590)) ([83b5963](https://github.com/ogcio/govie-ds/commit/83b59638f0f561cf05418bbb8a45788e9e5dee5d))
- Sync Link component with figma ([#505](https://github.com/ogcio/govie-ds/issues/505)) ([d7b24f0](https://github.com/ogcio/govie-ds/commit/d7b24f0fd543874f3b68c539550dd314e8f448da))
- Text Input sync with Figma ([#482](https://github.com/ogcio/govie-ds/issues/482)) ([a206fb0](https://github.com/ogcio/govie-ds/commit/a206fb0f2bc58b9ad9686eacd050d4c58854a4b8))
- update footer with slots ([#477](https://github.com/ogcio/govie-ds/issues/477)) ([2cd79bd](https://github.com/ogcio/govie-ds/commit/2cd79bd56bfd9df2a36bab1762e2334df9ee1c92))
- updated semantic colors + header/footer changes ([#539](https://github.com/ogcio/govie-ds/issues/539)) ([d3e9289](https://github.com/ogcio/govie-ds/commit/d3e92896f8cdb6a136a45c6aa93905c65cac1bda))
- Updating Semantic Color Tokens ([#526](https://github.com/ogcio/govie-ds/issues/526)) ([164e3cb](https://github.com/ogcio/govie-ds/commit/164e3cbee0a1042f88bdb482cf82bd187eec602f))

### Bug Fixes

- add button type to button group item ([#563](https://github.com/ogcio/govie-ds/issues/563)) ([e8c9210](https://github.com/ogcio/govie-ds/commit/e8c92103b9baba34a1e46f72886e6272126e6704))
- add form field with tag component ([#528](https://github.com/ogcio/govie-ds/issues/528)) ([aedaa5f](https://github.com/ogcio/govie-ds/commit/aedaa5ffb4a3a51592f4d9280db83cf231ac0cba))
- add placeholder option on select ([#549](https://github.com/ogcio/govie-ds/issues/549)) ([09f8aea](https://github.com/ogcio/govie-ds/commit/09f8aea9dde9d5b59ee6e02dea12ffadfaf34d89))
- add vertical align prop on table data and header ([#521](https://github.com/ogcio/govie-ds/issues/521)) ([907c141](https://github.com/ogcio/govie-ds/commit/907c14178209626886e00cc3dcad683a549cd5db))
- Adding Container in Footer ([#506](https://github.com/ogcio/govie-ds/issues/506)) ([75f897a](https://github.com/ogcio/govie-ds/commit/75f897a2f3a3ca2f95a6cf2900e3fab1261ca1d1))
- card and header issues ([799d22f](https://github.com/ogcio/govie-ds/commit/799d22f4e2258ade5318b2e83d208c7da488496b))
- Chevron icon in Select component ([#579](https://github.com/ogcio/govie-ds/issues/579)) ([6be38c7](https://github.com/ogcio/govie-ds/commit/6be38c76f9f406d34ff37eaa6e9509254bb12b66))
- client errors ([66d5844](https://github.com/ogcio/govie-ds/commit/66d5844bc5a7d34da6a6b87edcec560c5b1be930))
- combo-box height ([#502](https://github.com/ogcio/govie-ds/issues/502)) ([f92f522](https://github.com/ogcio/govie-ds/commit/f92f522167de1d8ba73aae65e632e9714195515c))
- copy to clipboard icon ([#560](https://github.com/ogcio/govie-ds/issues/560)) ([131fd8f](https://github.com/ogcio/govie-ds/commit/131fd8f0be9962705afa604269cfe24511de4528))
- Drawer component width size ([#504](https://github.com/ogcio/govie-ds/issues/504)) ([f955a0c](https://github.com/ogcio/govie-ds/commit/f955a0c68ca01b79aab6cdb2e95e7e016087c8ee))
- Fix secondaryLink "key" lint error ([#529](https://github.com/ogcio/govie-ds/issues/529)) ([da93e71](https://github.com/ogcio/govie-ds/commit/da93e714393b72f220bd6a87d0385cc177c648ec))
- Fix TabItem onTabSelected handler ([#511](https://github.com/ogcio/govie-ds/issues/511)) ([ba191e7](https://github.com/ogcio/govie-ds/commit/ba191e7c3dc08bbd7b5f8f23fad8ebf1ac38d7da))
- footer secondary slot ([ff60905](https://github.com/ogcio/govie-ds/commit/ff60905d104983e9c663fd39aef32eedfab1abd4))
- icon button sizes ([#508](https://github.com/ogcio/govie-ds/issues/508)) ([1e6c56d](https://github.com/ogcio/govie-ds/commit/1e6c56dc9348f4479fcf45e0a94f56d4935398bc))
- import types into FormField & omit style ([#575](https://github.com/ogcio/govie-ds/issues/575)) ([1190871](https://github.com/ogcio/govie-ds/commit/1190871f35082fbe5a6fbcdbf628e7dfb5bfef3b))
- Not-allowed cursor for disabled buttons ([#522](https://github.com/ogcio/govie-ds/issues/522)) ([2b4722f](https://github.com/ogcio/govie-ds/commit/2b4722ff61e413a10617abd8af9e8e9c14e71fdc))
- optional clearButtonEnabled on TextArea component ([#541](https://github.com/ogcio/govie-ds/issues/541)) ([f8cff65](https://github.com/ogcio/govie-ds/commit/f8cff65877b996a4cc184f3bb399f80f224c7bfd))
- Progress stepper label width ([#533](https://github.com/ogcio/govie-ds/issues/533)) ([f4bff7e](https://github.com/ogcio/govie-ds/commit/f4bff7e0846322c5066d073a9ffd9cd3b5563bf9))
- Radio group label spacing ([#551](https://github.com/ogcio/govie-ds/issues/551)) ([18baf71](https://github.com/ogcio/govie-ds/commit/18baf71a7b06a8edaa31b4bbc522adb7ae9850fb))
- Removing default size for the link ([#515](https://github.com/ogcio/govie-ds/issues/515)) ([adda944](https://github.com/ogcio/govie-ds/commit/adda9441f4b6c150f035328d3c6ffdd1868969d9))
- table component cell alignment ([#485](https://github.com/ogcio/govie-ds/issues/485)) ([f6a0678](https://github.com/ogcio/govie-ds/commit/f6a06784f4a727fa1b7f318d214078e0030bcd38))
- title not truncating in header ([#591](https://github.com/ogcio/govie-ds/issues/591)) ([7fd767d](https://github.com/ogcio/govie-ds/commit/7fd767d503d152bcdd17ffe413727401869f87ab))
- update combo box focus state ([#553](https://github.com/ogcio/govie-ds/issues/553)) ([6399ce2](https://github.com/ogcio/govie-ds/commit/6399ce280ae4d107252a7067dafeb37ba9aa4efa))
- update combo box focus state ([#586](https://github.com/ogcio/govie-ds/issues/586)) ([4327d28](https://github.com/ogcio/govie-ds/commit/4327d28cbc30cb73259335717ac5da8f5001d0e4))
- update disabled property select and select item ([#488](https://github.com/ogcio/govie-ds/issues/488)) ([46b3c24](https://github.com/ogcio/govie-ds/commit/46b3c24e6fc58b3c3c3f9dad4b1954bc00718afd))
- update dropdown item with additional props ([#489](https://github.com/ogcio/govie-ds/issues/489)) ([46862c3](https://github.com/ogcio/govie-ds/commit/46862c36c432cf4eb50cc4fd74d0e3a80f589370))
- update files with missing locale keys ([#499](https://github.com/ogcio/govie-ds/issues/499)) ([9d51ef2](https://github.com/ogcio/govie-ds/commit/9d51ef2953c0d549ede4fc3bf4e3e3af1c93981f))
- update link styling ([#565](https://github.com/ogcio/govie-ds/issues/565)) ([c3b506b](https://github.com/ogcio/govie-ds/commit/c3b506b1dfc7beef02ebb1c74c5be88d38bf7f5e))
- update pagination and use breakpoint hook ([#501](https://github.com/ogcio/govie-ds/issues/501)) ([3edb397](https://github.com/ogcio/govie-ds/commit/3edb397440cdb6bd21d00ed1c11f716eb7fa31ab))
- Update Progress Stepper label as optional ([#552](https://github.com/ogcio/govie-ds/issues/552)) ([8792750](https://github.com/ogcio/govie-ds/commit/879275054897a9941db79610c802fa7cf4a421c8))
- update react and html details component ([#607](https://github.com/ogcio/govie-ds/issues/607)) ([e87b2d7](https://github.com/ogcio/govie-ds/commit/e87b2d72c9c7ec6f6dd1af819de22bd0f131feef))
- update side navigation ([#545](https://github.com/ogcio/govie-ds/issues/545)) ([2333cbb](https://github.com/ogcio/govie-ds/commit/2333cbb327578a864979d5516cf42bdf273afc3a))
- update TextArea for controlled and uncontrolled usecases ([#605](https://github.com/ogcio/govie-ds/issues/605)) ([1ac8faf](https://github.com/ogcio/govie-ds/commit/1ac8faf5906eb9945eba5f400af0967ec3fd479b))
- use stack in footer ([#495](https://github.com/ogcio/govie-ds/issues/495)) ([4be1e11](https://github.com/ogcio/govie-ds/commit/4be1e11e807004152efb684f8a3e1ddd50eb0a8f))

### Miscellaneous Chores

- add tablet size to percy ([df2ab0f](https://github.com/ogcio/govie-ds/commit/df2ab0f3162639e1bb1e937f7aa34f4e2929882a))
- add uploaded files table ([#509](https://github.com/ogcio/govie-ds/issues/509)) ([c41d301](https://github.com/ogcio/govie-ds/commit/c41d301bb01b17d2ad622ed1dd781700bebba2c3))
- Adding semantic tokens on inputs ([#550](https://github.com/ogcio/govie-ds/issues/550)) ([65536cd](https://github.com/ogcio/govie-ds/commit/65536cd70c73f943697500561d3aaac14489149a))
- **auto-release:** release ([#619](https://github.com/ogcio/govie-ds/issues/619)) ([e5e52ee](https://github.com/ogcio/govie-ds/commit/e5e52ee27bd80881d39200149da0fc2ad7441bc8))
- **ci:** release main ([#481](https://github.com/ogcio/govie-ds/issues/481)) ([10ee31a](https://github.com/ogcio/govie-ds/commit/10ee31a750add6274865217714f66e5a7853f3be))
- **ci:** release main ([#483](https://github.com/ogcio/govie-ds/issues/483)) ([f5919cb](https://github.com/ogcio/govie-ds/commit/f5919cb3796ff28fa57f52c6800d46236568b117))
- **ci:** release main ([#496](https://github.com/ogcio/govie-ds/issues/496)) ([e4f5f7a](https://github.com/ogcio/govie-ds/commit/e4f5f7aa3777b752188eee5618bb1932ebd7a104))
- **ci:** release main ([#497](https://github.com/ogcio/govie-ds/issues/497)) ([972b463](https://github.com/ogcio/govie-ds/commit/972b4639fa231d83d0dbfe8087969712960bde45))
- **ci:** release main ([#503](https://github.com/ogcio/govie-ds/issues/503)) ([67874cd](https://github.com/ogcio/govie-ds/commit/67874cd3eba3498a7d7b88202db7482308186534))
- **ci:** release main ([#507](https://github.com/ogcio/govie-ds/issues/507)) ([503c609](https://github.com/ogcio/govie-ds/commit/503c609a245729dc341d15652c49a938c331c9dc))
- **ci:** release main ([#519](https://github.com/ogcio/govie-ds/issues/519)) ([de8c890](https://github.com/ogcio/govie-ds/commit/de8c890a3128880283e709e89c65820032ae8e40))
- **ci:** release main ([#524](https://github.com/ogcio/govie-ds/issues/524)) ([877baa5](https://github.com/ogcio/govie-ds/commit/877baa5f38516c91f3278f6f6dd525499bb054b2))
- **ci:** release main ([#530](https://github.com/ogcio/govie-ds/issues/530)) ([647e573](https://github.com/ogcio/govie-ds/commit/647e573249f44677e78f669d4f51dfd5cb16b959))
- **ci:** release main ([#537](https://github.com/ogcio/govie-ds/issues/537)) ([6f96e5b](https://github.com/ogcio/govie-ds/commit/6f96e5ba424be7b22c8b45285f4f0f109f15eaef))
- **ci:** release main ([#538](https://github.com/ogcio/govie-ds/issues/538)) ([5d8608e](https://github.com/ogcio/govie-ds/commit/5d8608e053af7fb0062b1e31880f438df8719a86))
- **ci:** release main ([#542](https://github.com/ogcio/govie-ds/issues/542)) ([4be8517](https://github.com/ogcio/govie-ds/commit/4be851700fd3b71cc2fd225f048c13e08e9429c4))
- **ci:** release main ([#547](https://github.com/ogcio/govie-ds/issues/547)) ([0104d66](https://github.com/ogcio/govie-ds/commit/0104d66e50c1604be308f15471437b49bdd11acb))
- **ci:** release main ([#556](https://github.com/ogcio/govie-ds/issues/556)) ([b6d3d6f](https://github.com/ogcio/govie-ds/commit/b6d3d6f51d0ea297308c28a5353eaf8d9505e3b6))
- **ci:** release main ([#561](https://github.com/ogcio/govie-ds/issues/561)) ([275aaa7](https://github.com/ogcio/govie-ds/commit/275aaa73587beaba8abfeda097e8d6db1dbb50f8))
- **ci:** release main ([#570](https://github.com/ogcio/govie-ds/issues/570)) ([71e7445](https://github.com/ogcio/govie-ds/commit/71e74450afe1ea7bb527a77f28a71f4947f0850d))
- **ci:** release main ([#581](https://github.com/ogcio/govie-ds/issues/581)) ([a2001f4](https://github.com/ogcio/govie-ds/commit/a2001f42241e4bcfc5792ddb247c98998f01f45a))
- **ci:** release main ([#583](https://github.com/ogcio/govie-ds/issues/583)) ([dd5854c](https://github.com/ogcio/govie-ds/commit/dd5854c369fdf8a25c82a226644b0d95e938545c))
- **ci:** release main ([#589](https://github.com/ogcio/govie-ds/issues/589)) ([a1d193a](https://github.com/ogcio/govie-ds/commit/a1d193a86593f1fd2120b8aa401980aa466603df))
- **ci:** release main ([#592](https://github.com/ogcio/govie-ds/issues/592)) ([bea6ca8](https://github.com/ogcio/govie-ds/commit/bea6ca8f930e040814f837dd0b3d3d60350ce51d))
- **ci:** release main ([#595](https://github.com/ogcio/govie-ds/issues/595)) ([20619dd](https://github.com/ogcio/govie-ds/commit/20619dd2133379f6b9d6d88dd3fcc4bf152724c3))
- combo box class name ([#555](https://github.com/ogcio/govie-ds/issues/555)) ([0b1cb52](https://github.com/ogcio/govie-ds/commit/0b1cb529dd59e1afb71e8426ff626d11ad0dab13))
- eslint update ([#498](https://github.com/ogcio/govie-ds/issues/498)) ([b379780](https://github.com/ogcio/govie-ds/commit/b37978011efd59e9bee03c4175fe63e3f36b6791))
- Exporting Label, Error and Hint props ([#567](https://github.com/ogcio/govie-ds/issues/567)) ([93469e5](https://github.com/ogcio/govie-ds/commit/93469e5319f65bb50979ee67c40f5c253ddf0c78))
- Sync storybook stories - Form & Components section ([#546](https://github.com/ogcio/govie-ds/issues/546)) ([d7facdd](https://github.com/ogcio/govie-ds/commit/d7facdd23a9c54166f7453f6bacb51d1ab34b17e))
- Sync storybook stories - Layout & Application sections ([#543](https://github.com/ogcio/govie-ds/issues/543)) ([0d3b6a2](https://github.com/ogcio/govie-ds/commit/0d3b6a293143978489ac98e4a6963c0902336e07))
- Sync storybook stories - Typo & Nav sections ([#544](https://github.com/ogcio/govie-ds/issues/544)) ([60b6cb4](https://github.com/ogcio/govie-ds/commit/60b6cb4ee0d968c4aa2d86185e116dfb6718dc1f))
- update menu input type to button for screen reader ([#577](https://github.com/ogcio/govie-ds/issues/577)) ([f6b8db4](https://github.com/ogcio/govie-ds/commit/f6b8db428d5578e352372d8667c875c226292815))
- vite update ([#484](https://github.com/ogcio/govie-ds/issues/484)) ([4621516](https://github.com/ogcio/govie-ds/commit/46215163b0d1b80fe25dccc173768fe075d8b77b))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @ogcio/design-system-tokens bumped to 1.5.0
  - devDependencies
    - @ogcio/design-system-tailwind bumped to 1.10.0
    - @ogcio/theme-govie bumped to 1.5.0

## [1.10.1](https://github.com/ogcio/govie-ds/compare/react-lib-v1.10.0...react-lib-v1.10.1) (2025-07-02)

### Bug Fixes

- update react and html details component ([#607](https://github.com/ogcio/govie-ds/issues/607)) ([e87b2d7](https://github.com/ogcio/govie-ds/commit/e87b2d72c9c7ec6f6dd1af819de22bd0f131feef))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @ogcio/design-system-tailwind bumped to 1.9.1
    - @ogcio/theme-govie bumped to 1.4.2

## [1.10.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.9.0...react-lib-v1.10.0) (2025-06-27)

### Features

- Autocomplete component + Breadcrumbs docs ([#596](https://github.com/ogcio/govie-ds/issues/596)) ([aec27b7](https://github.com/ogcio/govie-ds/commit/aec27b7ccf227075f8a20a31e1b9e14f12740d23))
- Label, Hint and Error supports rich content ([#604](https://github.com/ogcio/govie-ds/issues/604)) ([bc9503b](https://github.com/ogcio/govie-ds/commit/bc9503b6df37ae15715a72204a25fa547cb27405))
- SelectNext + Popover components ([#590](https://github.com/ogcio/govie-ds/issues/590)) ([83b5963](https://github.com/ogcio/govie-ds/commit/83b59638f0f561cf05418bbb8a45788e9e5dee5d))

### Bug Fixes

- update TextArea for controlled and uncontrolled usecases ([#605](https://github.com/ogcio/govie-ds/issues/605)) ([1ac8faf](https://github.com/ogcio/govie-ds/commit/1ac8faf5906eb9945eba5f400af0967ec3fd479b))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @ogcio/design-system-tailwind bumped to 1.9.0

## [1.9.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.8.3...react-lib-v1.9.0) (2025-06-17)

### Features

- Composable Card component ([#578](https://github.com/ogcio/govie-ds/issues/578)) ([0586c8f](https://github.com/ogcio/govie-ds/commit/0586c8faf2908a5029eed2aebcc31c7be7c048fe))

### Bug Fixes

- title not truncating in header ([#591](https://github.com/ogcio/govie-ds/issues/591)) ([7fd767d](https://github.com/ogcio/govie-ds/commit/7fd767d503d152bcdd17ffe413727401869f87ab))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @ogcio/design-system-tailwind bumped to 1.8.4

## [1.8.3](https://github.com/ogcio/govie-ds/compare/react-lib-v1.8.2...react-lib-v1.8.3) (2025-06-13)

### Bug Fixes

- update combo box focus state ([#586](https://github.com/ogcio/govie-ds/issues/586)) ([4327d28](https://github.com/ogcio/govie-ds/commit/4327d28cbc30cb73259335717ac5da8f5001d0e4))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @ogcio/design-system-tailwind bumped to 1.8.3

## [1.8.2](https://github.com/ogcio/govie-ds/compare/react-lib-v1.8.1...react-lib-v1.8.2) (2025-06-10)

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @ogcio/design-system-tokens bumped to 1.4.1
  - devDependencies
    - @ogcio/design-system-tailwind bumped to 1.8.2
    - @ogcio/theme-govie bumped to 1.4.1

## [1.8.1](https://github.com/ogcio/govie-ds/compare/react-lib-v1.8.0...react-lib-v1.8.1) (2025-06-09)

### Bug Fixes

- Chevron icon in Select component ([#579](https://github.com/ogcio/govie-ds/issues/579)) ([6be38c7](https://github.com/ogcio/govie-ds/commit/6be38c76f9f406d34ff37eaa6e9509254bb12b66))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @ogcio/design-system-tailwind bumped to 1.8.1

## [1.8.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.7.3...react-lib-v1.8.0) (2025-06-03)

### Features

- Progress Stepper improvements ([#569](https://github.com/ogcio/govie-ds/issues/569)) ([4931b46](https://github.com/ogcio/govie-ds/commit/4931b46f9241f4c1971855fb853be6766b25ea1b))

### Bug Fixes

- import types into FormField & omit style ([#575](https://github.com/ogcio/govie-ds/issues/575)) ([1190871](https://github.com/ogcio/govie-ds/commit/1190871f35082fbe5a6fbcdbf628e7dfb5bfef3b))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @ogcio/design-system-tailwind bumped to 1.8.0

## [1.7.3](https://github.com/ogcio/govie-ds/compare/react-lib-v1.7.2...react-lib-v1.7.3) (2025-05-29)

### Bug Fixes

- add button type to button group item ([#563](https://github.com/ogcio/govie-ds/issues/563)) ([e8c9210](https://github.com/ogcio/govie-ds/commit/e8c92103b9baba34a1e46f72886e6272126e6704))
- copy to clipboard icon ([#560](https://github.com/ogcio/govie-ds/issues/560)) ([131fd8f](https://github.com/ogcio/govie-ds/commit/131fd8f0be9962705afa604269cfe24511de4528))
- update link styling ([#565](https://github.com/ogcio/govie-ds/issues/565)) ([c3b506b](https://github.com/ogcio/govie-ds/commit/c3b506b1dfc7beef02ebb1c74c5be88d38bf7f5e))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @ogcio/design-system-tailwind bumped to 1.7.3

## [1.7.2](https://github.com/ogcio/govie-ds/compare/react-lib-v1.7.1...react-lib-v1.7.2) (2025-05-19)

### Bug Fixes

- Radio group label spacing ([#551](https://github.com/ogcio/govie-ds/issues/551)) ([18baf71](https://github.com/ogcio/govie-ds/commit/18baf71a7b06a8edaa31b4bbc522adb7ae9850fb))
- update combo box focus state ([#553](https://github.com/ogcio/govie-ds/issues/553)) ([6399ce2](https://github.com/ogcio/govie-ds/commit/6399ce280ae4d107252a7067dafeb37ba9aa4efa))
- Update Progress Stepper label as optional ([#552](https://github.com/ogcio/govie-ds/issues/552)) ([8792750](https://github.com/ogcio/govie-ds/commit/879275054897a9941db79610c802fa7cf4a421c8))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @ogcio/design-system-tailwind bumped to 1.7.2

## [1.7.1](https://github.com/ogcio/govie-ds/compare/react-lib-v1.7.0...react-lib-v1.7.1) (2025-05-12)

### Bug Fixes

- add placeholder option on select ([#549](https://github.com/ogcio/govie-ds/issues/549)) ([09f8aea](https://github.com/ogcio/govie-ds/commit/09f8aea9dde9d5b59ee6e02dea12ffadfaf34d89))
- update side navigation ([#545](https://github.com/ogcio/govie-ds/issues/545)) ([2333cbb](https://github.com/ogcio/govie-ds/commit/2333cbb327578a864979d5516cf42bdf273afc3a))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @ogcio/design-system-tailwind bumped to 1.7.1

## [1.7.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.6.0...react-lib-v1.7.0) (2025-05-06)

### Features

- Add side navigation component to React and HTML library ([#540](https://github.com/ogcio/govie-ds/issues/540)) ([30cd784](https://github.com/ogcio/govie-ds/commit/30cd78491ff2a862d8557514acf427cbb014dede))
- updated semantic colors + header/footer changes ([#539](https://github.com/ogcio/govie-ds/issues/539)) ([d3e9289](https://github.com/ogcio/govie-ds/commit/d3e92896f8cdb6a136a45c6aa93905c65cac1bda))

### Bug Fixes

- optional clearButtonEnabled on TextArea component ([#541](https://github.com/ogcio/govie-ds/issues/541)) ([f8cff65](https://github.com/ogcio/govie-ds/commit/f8cff65877b996a4cc184f3bb399f80f224c7bfd))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @ogcio/design-system-tokens bumped to 1.4.0
  - devDependencies
    - @ogcio/design-system-tailwind bumped to 1.7.0
    - @ogcio/theme-govie bumped to 1.4.0

## [1.6.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.5.2...react-lib-v1.6.0) (2025-04-28)

### Features

- Adding feedback form in docs ([#527](https://github.com/ogcio/govie-ds/issues/527)) ([afc68d5](https://github.com/ogcio/govie-ds/commit/afc68d5869e9169525f5eb4afaabc75d76b98dd4))
- Updating Semantic Color Tokens ([#526](https://github.com/ogcio/govie-ds/issues/526)) ([164e3cb](https://github.com/ogcio/govie-ds/commit/164e3cbee0a1042f88bdb482cf82bd187eec602f))

### Bug Fixes

- Progress stepper label width ([#533](https://github.com/ogcio/govie-ds/issues/533)) ([f4bff7e](https://github.com/ogcio/govie-ds/commit/f4bff7e0846322c5066d073a9ffd9cd3b5563bf9))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @ogcio/design-system-tokens bumped to 1.3.0
  - devDependencies
    - @ogcio/design-system-tailwind bumped to 1.6.0
    - @ogcio/theme-govie bumped to 1.3.0

## [1.5.2](https://github.com/ogcio/govie-ds/compare/react-lib-v1.5.1...react-lib-v1.5.2) (2025-04-28)

### Bug Fixes

- card and header issues ([799d22f](https://github.com/ogcio/govie-ds/commit/799d22f4e2258ade5318b2e83d208c7da488496b))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @ogcio/design-system-tailwind bumped to 1.5.2

## [1.5.1](https://github.com/ogcio/govie-ds/compare/react-lib-v1.5.0...react-lib-v1.5.1) (2025-04-24)

### Bug Fixes

- add form field with tag component ([#528](https://github.com/ogcio/govie-ds/issues/528)) ([aedaa5f](https://github.com/ogcio/govie-ds/commit/aedaa5ffb4a3a51592f4d9280db83cf231ac0cba))
- Fix secondaryLink "key" lint error ([#529](https://github.com/ogcio/govie-ds/issues/529)) ([da93e71](https://github.com/ogcio/govie-ds/commit/da93e714393b72f220bd6a87d0385cc177c648ec))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @ogcio/design-system-tailwind bumped to 1.5.1

## [1.5.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.4.0...react-lib-v1.5.0) (2025-04-18)

### Features

- add button group component ([#518](https://github.com/ogcio/govie-ds/issues/518)) ([de6aed4](https://github.com/ogcio/govie-ds/commit/de6aed4a9660252f00990bed09b76c214082cd45))
- add score select component ([#525](https://github.com/ogcio/govie-ds/issues/525)) ([11ab372](https://github.com/ogcio/govie-ds/commit/11ab3728f10ab01d7c86e864946c71a0e03526e4))

### Bug Fixes

- Not-allowed cursor for disabled buttons ([#522](https://github.com/ogcio/govie-ds/issues/522)) ([2b4722f](https://github.com/ogcio/govie-ds/commit/2b4722ff61e413a10617abd8af9e8e9c14e71fdc))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @ogcio/design-system-tailwind bumped to 1.5.0

## [1.4.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.3.0...react-lib-v1.4.0) (2025-04-14)

### Features

- Accept custom link in components ([#517](https://github.com/ogcio/govie-ds/issues/517)) ([da6d0e0](https://github.com/ogcio/govie-ds/commit/da6d0e07a407b95e8078588c069a90e72706b4d1))
- Adding utilitySlot in Header component ([#514](https://github.com/ogcio/govie-ds/issues/514)) ([794d9b7](https://github.com/ogcio/govie-ds/commit/794d9b75ede7f35a60464609096ce5971b5a7754))

### Bug Fixes

- add vertical align prop on table data and header ([#521](https://github.com/ogcio/govie-ds/issues/521)) ([907c141](https://github.com/ogcio/govie-ds/commit/907c14178209626886e00cc3dcad683a549cd5db))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @ogcio/design-system-tailwind bumped to 1.4.0

## [1.3.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.2.3...react-lib-v1.3.0) (2025-04-09)

### Features

- Sync Link component with figma ([#505](https://github.com/ogcio/govie-ds/issues/505)) ([d7b24f0](https://github.com/ogcio/govie-ds/commit/d7b24f0fd543874f3b68c539550dd314e8f448da))

### Bug Fixes

- Adding Container in Footer ([#506](https://github.com/ogcio/govie-ds/issues/506)) ([75f897a](https://github.com/ogcio/govie-ds/commit/75f897a2f3a3ca2f95a6cf2900e3fab1261ca1d1))
- Fix TabItem onTabSelected handler ([#511](https://github.com/ogcio/govie-ds/issues/511)) ([ba191e7](https://github.com/ogcio/govie-ds/commit/ba191e7c3dc08bbd7b5f8f23fad8ebf1ac38d7da))
- icon button sizes ([#508](https://github.com/ogcio/govie-ds/issues/508)) ([1e6c56d](https://github.com/ogcio/govie-ds/commit/1e6c56dc9348f4479fcf45e0a94f56d4935398bc))
- Removing default size for the link ([#515](https://github.com/ogcio/govie-ds/issues/515)) ([adda944](https://github.com/ogcio/govie-ds/commit/adda9441f4b6c150f035328d3c6ffdd1868969d9))
- update files with missing locale keys ([#499](https://github.com/ogcio/govie-ds/issues/499)) ([9d51ef2](https://github.com/ogcio/govie-ds/commit/9d51ef2953c0d549ede4fc3bf4e3e3af1c93981f))
- update pagination and use breakpoint hook ([#501](https://github.com/ogcio/govie-ds/issues/501)) ([3edb397](https://github.com/ogcio/govie-ds/commit/3edb397440cdb6bd21d00ed1c11f716eb7fa31ab))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @ogcio/design-system-tailwind bumped to 1.3.0

## [1.2.3](https://github.com/ogcio/govie-ds/compare/react-lib-v1.2.2...react-lib-v1.2.3) (2025-04-03)

### Bug Fixes

- combo-box height ([#502](https://github.com/ogcio/govie-ds/issues/502)) ([f92f522](https://github.com/ogcio/govie-ds/commit/f92f522167de1d8ba73aae65e632e9714195515c))
- Drawer component width size ([#504](https://github.com/ogcio/govie-ds/issues/504)) ([f955a0c](https://github.com/ogcio/govie-ds/commit/f955a0c68ca01b79aab6cdb2e95e7e016087c8ee))

### Dependencies

- The following workspace dependencies were updated
  - devDependencies
    - @ogcio/design-system-tailwind bumped to 1.2.3

## [1.2.2](https://github.com/ogcio/govie-ds/compare/react-lib-v1.2.1...react-lib-v1.2.2) (2025-03-31)

### Bug Fixes

- footer secondary slot ([ff60905](https://github.com/ogcio/govie-ds/commit/ff60905d104983e9c663fd39aef32eedfab1abd4))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @ogcio/design-system-tokens bumped to 1.2.2
  - devDependencies
    - @ogcio/design-system-eslint-config bumped to 1.2.4
    - @ogcio/design-system-prettier-config bumped to 1.0.5
    - @ogcio/design-system-tailwind bumped to 1.2.2
    - @ogcio/theme-govie bumped to 1.2.2

## [1.2.1](https://github.com/ogcio/govie-ds/compare/react-lib-v1.2.0...react-lib-v1.2.1) (2025-03-31)

### Bug Fixes

- use stack in footer ([#495](https://github.com/ogcio/govie-ds/issues/495)) ([4be1e11](https://github.com/ogcio/govie-ds/commit/4be1e11e807004152efb684f8a3e1ddd50eb0a8f))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @ogcio/design-system-tokens bumped to 1.2.1
  - devDependencies
    - @ogcio/design-system-eslint-config bumped to 1.2.3
    - @ogcio/design-system-prettier-config bumped to 1.0.4
    - @ogcio/design-system-tailwind bumped to 1.2.1
    - @ogcio/theme-govie bumped to 1.2.1

## [1.2.0](https://github.com/ogcio/govie-ds/compare/react-lib-v1.1.1...react-lib-v1.2.0) (2025-03-26)

### Features

- Adding number indicator on Progress Stepper component ([#486](https://github.com/ogcio/govie-ds/issues/486)) ([23297b7](https://github.com/ogcio/govie-ds/commit/23297b7b4befc216ef76488e103d965c98b45fcf))
- Modal component sync with Figma ([#480](https://github.com/ogcio/govie-ds/issues/480)) ([d83ff0c](https://github.com/ogcio/govie-ds/commit/d83ff0cb6969c05a5e9210b4b01afd2b186e5ef8))
- Text Input sync with Figma ([#482](https://github.com/ogcio/govie-ds/issues/482)) ([a206fb0](https://github.com/ogcio/govie-ds/commit/a206fb0f2bc58b9ad9686eacd050d4c58854a4b8))
- update footer with slots ([#477](https://github.com/ogcio/govie-ds/issues/477)) ([2cd79bd](https://github.com/ogcio/govie-ds/commit/2cd79bd56bfd9df2a36bab1762e2334df9ee1c92))

### Bug Fixes

- table component cell alignment ([#485](https://github.com/ogcio/govie-ds/issues/485)) ([f6a0678](https://github.com/ogcio/govie-ds/commit/f6a06784f4a727fa1b7f318d214078e0030bcd38))
- update disabled property select and select item ([#488](https://github.com/ogcio/govie-ds/issues/488)) ([46b3c24](https://github.com/ogcio/govie-ds/commit/46b3c24e6fc58b3c3c3f9dad4b1954bc00718afd))
- update dropdown item with additional props ([#489](https://github.com/ogcio/govie-ds/issues/489)) ([46862c3](https://github.com/ogcio/govie-ds/commit/46862c36c432cf4eb50cc4fd74d0e3a80f589370))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @ogcio/design-system-tokens bumped to 1.2.0
  - devDependencies
    - @ogcio/design-system-eslint-config bumped to 1.2.2
    - @ogcio/design-system-prettier-config bumped to 1.0.3
    - @ogcio/design-system-tailwind bumped to 1.2.0
    - @ogcio/theme-govie bumped to 1.2.0

## [1.1.1](https://github.com/ogcio/govie-ds/compare/react-lib-v1.1.0...react-lib-v1.1.1) (2025-03-18)

### Bug Fixes

- client errors ([66d5844](https://github.com/ogcio/govie-ds/commit/66d5844bc5a7d34da6a6b87edcec560c5b1be930))

### Dependencies

- The following workspace dependencies were updated
  - dependencies
    - @ogcio/design-system-tokens bumped to 0.7.2
  - devDependencies
    - @ogcio/design-system-eslint-config bumped to 1.2.1
    - @ogcio/design-system-prettier-config bumped to 1.0.2
    - @ogcio/design-system-tailwind bumped to 1.1.1
    - @ogcio/theme-govie bumped to 0.6.2

## [1.1.0](https://github.com/ogcio/govie-ds/compare/react-v1.0.0...react-v1.1.0) (2025-03-14)

### Features

- Adding inset prop in Container ([#471](https://github.com/ogcio/govie-ds/issues/471)) ([b6fb040](https://github.com/ogcio/govie-ds/commit/b6fb0409d184f76f1c845744116958a9838677be))

### Bug Fixes

- update tailwind config safelist ([#473](https://github.com/ogcio/govie-ds/issues/473)) ([00b95bb](https://github.com/ogcio/govie-ds/commit/00b95bb54c26b8805be02b0c347c832f5df1d44b))

## [1.0.0](https://github.com/ogcio/govie-ds/compare/react-v0.39.0...react-v1.0.0) (2025-03-10)

### ⚠ BREAKING CHANGES

- add `FormField` wrapper for input ([#461](https://github.com/ogcio/govie-ds/issues/461))

### Features

- add `FormField` wrapper for input ([#461](https://github.com/ogcio/govie-ds/issues/461)) ([448b15c](https://github.com/ogcio/govie-ds/commit/448b15cd530b78787920e409fa64fdee85692122))
- add data grid example ([#457](https://github.com/ogcio/govie-ds/issues/457)) ([c6864b1](https://github.com/ogcio/govie-ds/commit/c6864b1021e52315a761f13595ea62352a3de6df))
- Composable ProgressStepper ([#462](https://github.com/ogcio/govie-ds/issues/462)) ([a7cba84](https://github.com/ogcio/govie-ds/commit/a7cba842249dd8d52189470ca9a99059e1188927))

### Bug Fixes

- support multiple file upload ([d8543af](https://github.com/ogcio/govie-ds/commit/d8543affb78eb60103e0163442d4d489ed915251))
- update tab list checked state ([#465](https://github.com/ogcio/govie-ds/issues/465)) ([6b5eb37](https://github.com/ogcio/govie-ds/commit/6b5eb37703f8f2016d3229b16e015699aae55e38))

## [0.39.0](https://github.com/ogcio/govie-ds/compare/react-v0.38.1...react-v0.39.0) (2025-03-03)

### Features

- localisation ([#452](https://github.com/ogcio/govie-ds/issues/452)) ([3b65eed](https://github.com/ogcio/govie-ds/commit/3b65eeddb4da1b55e508e201b4f0f08cd9edd39e))

### Bug Fixes

- update link as button classes ([#445](https://github.com/ogcio/govie-ds/issues/445)) ([35e1019](https://github.com/ogcio/govie-ds/commit/35e10196ab205dde48be2233058cd52a42acc5ee))

## [0.38.1](https://github.com/ogcio/govie-ds/compare/react-v0.38.0...react-v0.38.1) (2025-02-26)

### Bug Fixes

- focus for firefox and safari ([#455](https://github.com/ogcio/govie-ds/issues/455)) ([eabdf6e](https://github.com/ogcio/govie-ds/commit/eabdf6ec6ef8599e16d026f4dc3dd9e8a113b10e))

## [0.38.0](https://github.com/ogcio/govie-ds/compare/react-v0.37.2...react-v0.38.0) (2025-02-25)

### Features

- add list item component ([#446](https://github.com/ogcio/govie-ds/issues/446)) ([9188407](https://github.com/ogcio/govie-ds/commit/91884071bacffeecc5c6dbbaa631356667631285))
- add support to react router ([#451](https://github.com/ogcio/govie-ds/issues/451)) ([830fa90](https://github.com/ogcio/govie-ds/commit/830fa9024af9c0d9d4c32d417748341c972df523))

### Bug Fixes

- Breadcrumbs new styles ([#448](https://github.com/ogcio/govie-ds/issues/448)) ([7c7a266](https://github.com/ogcio/govie-ds/commit/7c7a266e78c2159417b698168beda7d4b0261d27))
- restore half width on input ([#453](https://github.com/ogcio/govie-ds/issues/453)) ([fe13467](https://github.com/ogcio/govie-ds/commit/fe13467dfc7effe0a7fcd84e727cf39700773951))
- update Facebook icon ([a6e4525](https://github.com/ogcio/govie-ds/commit/a6e4525cc76d5cddb75dacda0daefaf13ed72776))

## [0.37.2](https://github.com/ogcio/govie-ds/compare/react-v0.37.1...react-v0.37.2) (2025-02-20)

### Bug Fixes

- Progress bar new style ([#444](https://github.com/ogcio/govie-ds/issues/444)) ([0e1327b](https://github.com/ogcio/govie-ds/commit/0e1327bd7d117667c974fda723baaf14477f42ec))
- Progress stepper new style ([#442](https://github.com/ogcio/govie-ds/issues/442)) ([cbfb6dc](https://github.com/ogcio/govie-ds/commit/cbfb6dc05ccf0b9eec59cf389bc8048f5f143a44))

## [0.37.1](https://github.com/ogcio/govie-ds/compare/react-v0.37.0...react-v0.37.1) (2025-02-18)

### Bug Fixes

- Accordion styles ([#437](https://github.com/ogcio/govie-ds/issues/437)) ([d74d286](https://github.com/ogcio/govie-ds/commit/d74d28623a3d67be86c647ffbb8aabee817fe469))

## [0.37.0](https://github.com/ogcio/govie-ds/compare/react-v0.36.1...react-v0.37.0) (2025-02-11)

### Features

- new Toast component ([#420](https://github.com/ogcio/govie-ds/issues/420)) ([b2a53b2](https://github.com/ogcio/govie-ds/commit/b2a53b2b62fc0ade3ef7137e7406c1f90c774e3b))

### Bug Fixes

- CheckBox defaultChecked ([#432](https://github.com/ogcio/govie-ds/issues/432)) ([d35fb02](https://github.com/ogcio/govie-ds/commit/d35fb02adca8c717c71e5a35b92492051f4a0286))
- fixes for textarea and input ([#427](https://github.com/ogcio/govie-ds/issues/427)) ([550c5c3](https://github.com/ogcio/govie-ds/commit/550c5c3546b4d208dfa2bbec7604bf47b155df90))

## [0.36.1](https://github.com/ogcio/govie-ds/compare/react-v0.36.0...react-v0.36.1) (2025-02-05)

### Bug Fixes

- expose classname for Stack component ([#421](https://github.com/ogcio/govie-ds/issues/421)) ([d669f6d](https://github.com/ogcio/govie-ds/commit/d669f6d1ff272b9d561974e4670ffd5b9ee90caf))
- Header "order" items for accessbility and Adding "showTitleOnMobile" prop in Header ([#423](https://github.com/ogcio/govie-ds/issues/423)) ([21c1d17](https://github.com/ogcio/govie-ds/commit/21c1d176056bf78c4dcc8d40ba4d53f6fcdb1cfe))
- update tooltip with escape and focus functionality ([#419](https://github.com/ogcio/govie-ds/issues/419)) ([5409e6e](https://github.com/ogcio/govie-ds/commit/5409e6ebe29c3ff50b90dc65f4e11c63fef3d5de))

## [0.36.0](https://github.com/ogcio/govie-ds/compare/react-v0.35.0...react-v0.36.0) (2025-01-30)

### Features

- Details component ([#416](https://github.com/ogcio/govie-ds/issues/416)) ([93ea9a1](https://github.com/ogcio/govie-ds/commit/93ea9a1cb39d786df429a81310beea50e9bdade5))

### Bug Fixes

- add fixed table layout ([#418](https://github.com/ogcio/govie-ds/issues/418)) ([2b4359a](https://github.com/ogcio/govie-ds/commit/2b4359a70a74706a3ca0bc24dfad7979f8c9dfa7))

## [0.35.0](https://github.com/ogcio/govie-ds/compare/react-v0.34.0...react-v0.35.0) (2025-01-24)

### Features

- drawer component - reactjs ([#402](https://github.com/ogcio/govie-ds/issues/402)) ([ff53fa7](https://github.com/ogcio/govie-ds/commit/ff53fa71e32e8a44d292bbcad1463ac5bb2c92ae))
- header support custom drawer content - reactjs ([#406](https://github.com/ogcio/govie-ds/issues/406)) ([328ae5d](https://github.com/ogcio/govie-ds/commit/328ae5d386f421cec767d8d92a676280cb73bf8c))

### Bug Fixes

- change default logo ([#408](https://github.com/ogcio/govie-ds/issues/408)) ([eb8587a](https://github.com/ogcio/govie-ds/commit/eb8587a3150242e63bf026ce2864cf1116aa481c))

## [0.34.0](https://github.com/ogcio/govie-ds/compare/react-v0.33.1...react-v0.34.0) (2025-01-21)

### Features

- add social network icons ([#401](https://github.com/ogcio/govie-ds/issues/401)) ([e797dba](https://github.com/ogcio/govie-ds/commit/e797dbaa94026fe521f92ac946db0f5b1aa303eb))
- Modal enhancements ([#393](https://github.com/ogcio/govie-ds/issues/393)) ([96818e1](https://github.com/ogcio/govie-ds/commit/96818e1ac3c5e9c87e6e4ce990371ba774fbfbaa))

### Bug Fixes

- fixing Header component and templates ([#388](https://github.com/ogcio/govie-ds/issues/388)) ([f7bc2ad](https://github.com/ogcio/govie-ds/commit/f7bc2ad61354b95338d3161c6e1ff6834a6ce8b1))

## [0.33.1](https://github.com/ogcio/govie-ds/compare/react-v0.33.0...react-v0.33.1) (2025-01-15)

### Bug Fixes

- add missing icons ([1899f67](https://github.com/ogcio/govie-ds/commit/1899f676db5480992e4e4c39735ede59a03091dd))
- add missing icons ([#394](https://github.com/ogcio/govie-ds/issues/394)) ([551aecb](https://github.com/ogcio/govie-ds/commit/551aecb094dfe106024d3c4f748c675a70ba2f7e))

## [0.33.0](https://github.com/ogcio/govie-ds/compare/react-v0.32.0...react-v0.33.0) (2025-01-13)

### Features

- support react 19 ([#380](https://github.com/ogcio/govie-ds/issues/380)) ([bf552ff](https://github.com/ogcio/govie-ds/commit/bf552ff8327fe1e8776d8aa53fdf8fa04d23fab7))

### Bug Fixes

- add iframe media type to card component ([#387](https://github.com/ogcio/govie-ds/issues/387)) ([fcaed1f](https://github.com/ogcio/govie-ds/commit/fcaed1f16ade1a899b27265dc6d789782ca2b7d9))
- icon font weight ([#391](https://github.com/ogcio/govie-ds/issues/391)) ([2da8fca](https://github.com/ogcio/govie-ds/commit/2da8fca864442218703ac1328a47bbdfabee08ac))

### Performance Improvements

- fix flaky tests ([#389](https://github.com/ogcio/govie-ds/issues/389)) ([c22af0b](https://github.com/ogcio/govie-ds/commit/c22af0b783b951ef8c831d7b79080c9312beb323))

## [0.32.0](https://github.com/ogcio/govie-ds/compare/react-v0.31.0...react-v0.32.0) (2025-01-07)

### Features

- add external link property to header and footer ([#378](https://github.com/ogcio/govie-ds/issues/378)) ([34b726e](https://github.com/ogcio/govie-ds/commit/34b726ea8112ac102f1d985f30559eb2deafcf25))
- adding slots feature in govieHeader macro ([#373](https://github.com/ogcio/govie-ds/issues/373)) ([95fd203](https://github.com/ogcio/govie-ds/commit/95fd2034aef907084e067628dae18f600b1482b8))
- composable combo box ([#381](https://github.com/ogcio/govie-ds/issues/381)) ([6d21aa5](https://github.com/ogcio/govie-ds/commit/6d21aa5631903d5faccd400ad27f72e6e78bff20))
- Progress Bar component ([#369](https://github.com/ogcio/govie-ds/issues/369)) ([83add63](https://github.com/ogcio/govie-ds/commit/83add6397dedf6db84ab18a3f4aa0fc99eb4eebe))

### Bug Fixes

- small checkbox alignment ([#383](https://github.com/ogcio/govie-ds/issues/383)) ([7c972a7](https://github.com/ogcio/govie-ds/commit/7c972a76e6c2e5535af579e05f67780d6b48a9fa))

## [0.31.0](https://github.com/ogcio/govie-ds/compare/react-v0.30.0...react-v0.31.0) (2024-12-19)

### Features

- select composable ([#376](https://github.com/ogcio/govie-ds/issues/376)) ([8c212b0](https://github.com/ogcio/govie-ds/commit/8c212b02400d66ef8c86c751147275564efefb33))

## [0.30.0](https://github.com/ogcio/govie-ds/compare/react-v0.29.0...react-v0.30.0) (2024-12-18)

### Features

- add html and macro for tooltip ([#371](https://github.com/ogcio/govie-ds/issues/371)) ([adebe40](https://github.com/ogcio/govie-ds/commit/adebe405318eb44503817356a429105cc9c0c024))

### Bug Fixes

- assets and logo ([#374](https://github.com/ogcio/govie-ds/issues/374)) ([86cf4dc](https://github.com/ogcio/govie-ds/commit/86cf4dcc66aa09bcc252100b0d3fc95687a55021))
- checkbox feedback fixes ([#372](https://github.com/ogcio/govie-ds/issues/372)) ([842c48d](https://github.com/ogcio/govie-ds/commit/842c48dcf9c75ab45cdcd490371e20387c847c57))
- show mobile menu for languages ([#370](https://github.com/ogcio/govie-ds/issues/370)) ([0f258e1](https://github.com/ogcio/govie-ds/commit/0f258e161530e8cce7f2ae9a2e58b2c70fb61e27))

## [0.29.0](https://github.com/ogcio/govie-ds/compare/react-v0.28.0...react-v0.29.0) (2024-12-12)

### Features

- accordion component ([#360](https://github.com/ogcio/govie-ds/issues/360)) ([dc49ba6](https://github.com/ogcio/govie-ds/commit/dc49ba64903a0efd1160045a113b5a129b32339c))
- add react tooltip component ([#367](https://github.com/ogcio/govie-ds/issues/367)) ([708f1e6](https://github.com/ogcio/govie-ds/commit/708f1e66995c180ba93d69997f1a5fa8887a82a6))
- button and links ([#368](https://github.com/ogcio/govie-ds/issues/368)) ([b9659de](https://github.com/ogcio/govie-ds/commit/b9659ded59099aca2227bf32489c6afc6d5eef6f))
- slot items for Header component (react) ([#350](https://github.com/ogcio/govie-ds/issues/350)) ([3615649](https://github.com/ogcio/govie-ds/commit/3615649cd0e6a8884f21636a0e787ac5922c9337))
- table component html and macro implementation ([#359](https://github.com/ogcio/govie-ds/issues/359)) ([1b7601e](https://github.com/ogcio/govie-ds/commit/1b7601e11030f2784c79dece0ed169d69ac30780))

### Bug Fixes

- icon resources ([#364](https://github.com/ogcio/govie-ds/issues/364)) ([2f1b1a9](https://github.com/ogcio/govie-ds/commit/2f1b1a9477d16e0c805ff4b8ff815cbc7c2b4477))

## [0.28.0](https://github.com/ogcio/govie-ds/compare/react-v0.27.0...react-v0.28.0) (2024-12-09)

### Features

- Progress Stepper component ([#356](https://github.com/ogcio/govie-ds/issues/356)) ([e461069](https://github.com/ogcio/govie-ds/commit/e461069cf98e4d655fa14ed2b216741f409f9f20))

## [0.27.0](https://github.com/ogcio/govie-ds/compare/react-v0.26.1...react-v0.27.0) (2024-12-06)

### Features

- react table component ([#351](https://github.com/ogcio/govie-ds/issues/351)) ([18191a7](https://github.com/ogcio/govie-ds/commit/18191a77668a7464b17c0be76b3f78953760dd30))

## [0.26.1](https://github.com/ogcio/govie-ds/compare/react-v0.26.0...react-v0.26.1) (2024-12-05)

### Bug Fixes

- tailwind typography configuration ([#354](https://github.com/ogcio/govie-ds/issues/354)) ([cb0ae07](https://github.com/ogcio/govie-ds/commit/cb0ae0744e440befcb2fd95defa1f74300c3d97e))

## [0.26.0](https://github.com/ogcio/govie-ds/compare/react-v0.25.0...react-v0.26.0) (2024-12-04)

### Features

- breadcrumbs component ([#334](https://github.com/ogcio/govie-ds/issues/334)) ([8d21c6a](https://github.com/ogcio/govie-ds/commit/8d21c6afbe622df24c4c2f3353f00a72aed1840b))
- summary list component ([#339](https://github.com/ogcio/govie-ds/issues/339)) ([f6682be](https://github.com/ogcio/govie-ds/commit/f6682be105126afff5dd41cc1ddcc0d5d58cdef9))

### Bug Fixes

- header improvements ([#338](https://github.com/ogcio/govie-ds/issues/338)) ([cd5b246](https://github.com/ogcio/govie-ds/commit/cd5b2462eebcef1f18c59b9b6d964b3be29a31a0))
- js import search template ([#347](https://github.com/ogcio/govie-ds/issues/347)) ([1d57480](https://github.com/ogcio/govie-ds/commit/1d574806298e0ffe49f51399cbd12c9ccc69cc56))
- pagination consistent width across html and react platforms ([#337](https://github.com/ogcio/govie-ds/issues/337)) ([0d8cef1](https://github.com/ogcio/govie-ds/commit/0d8cef1d4a66507f31ebf995c9bc23ab8143b73e))
- remove !important classes ([#352](https://github.com/ogcio/govie-ds/issues/352)) ([98efd7c](https://github.com/ogcio/govie-ds/commit/98efd7cc5b7b01b9d42a57d923a6dcfa7ea3512c))

## [0.25.0](https://github.com/ogcio/govie-ds/compare/react-v0.24.0...react-v0.25.0) (2024-11-25)

### Features

- html pagination component ([#332](https://github.com/ogcio/govie-ds/issues/332)) ([aae921f](https://github.com/ogcio/govie-ds/commit/aae921ff7bb799be6bfc75acaf7664272f755841))
- html toast component ([#335](https://github.com/ogcio/govie-ds/issues/335)) ([0afc349](https://github.com/ogcio/govie-ds/commit/0afc349177d051e799d3b06dc56176419256b16f))

## [0.24.0](https://github.com/ogcio/govie-ds/compare/react-v0.23.0...react-v0.24.0) (2024-11-20)

### Features

- stack component ([#328](https://github.com/ogcio/govie-ds/issues/328)) ([fe06a57](https://github.com/ogcio/govie-ds/commit/fe06a57b46512fecb8c8c0f1c99d422714b1d6b8))
- toast component ([#331](https://github.com/ogcio/govie-ds/issues/331)) ([1ca741e](https://github.com/ogcio/govie-ds/commit/1ca741e609763ba847f24cfd259a8b727d87a498))

## [0.23.0](https://github.com/ogcio/govie-ds/compare/react-v0.22.0...react-v0.23.0) (2024-11-18)

### Features

- add react pagination component ([#323](https://github.com/ogcio/govie-ds/issues/323)) ([56eaf79](https://github.com/ogcio/govie-ds/commit/56eaf792baa2b373f282e2d7153dee875b55f2a5))

### Bug Fixes

- add container for header ([#327](https://github.com/ogcio/govie-ds/issues/327)) ([34c67c6](https://github.com/ogcio/govie-ds/commit/34c67c64ff877f0150d4b58b974e2c13eb4065ad))

## [0.22.0](https://github.com/ogcio/govie-ds/compare/react-v0.21.0...react-v0.22.0) (2024-11-13)

### Features

- alert component ([#320](https://github.com/ogcio/govie-ds/issues/320)) ([7322952](https://github.com/ogcio/govie-ds/commit/732295279d8cc388c2bb0c522c7fc3200978f6e3))

### Bug Fixes

- adding rounded border for input fields ([#322](https://github.com/ogcio/govie-ds/issues/322)) ([959f269](https://github.com/ogcio/govie-ds/commit/959f269694f218aa0f25aa8ae750259749a300b5))
- radio feedback fixes ([#324](https://github.com/ogcio/govie-ds/issues/324)) ([ed5d897](https://github.com/ogcio/govie-ds/commit/ed5d897ba4af2a7727c33916c06df38eb274a558))

## [0.21.0](https://github.com/ogcio/govie-ds/compare/react-v0.20.1...react-v0.21.0) (2024-11-08)

### Features

- add spinner component ([#317](https://github.com/ogcio/govie-ds/issues/317)) ([8f68d8f](https://github.com/ogcio/govie-ds/commit/8f68d8f8512dcd12e13c5249a960e3c2981630d3))
- sync sb sync classes ([#315](https://github.com/ogcio/govie-ds/issues/315)) ([efa41df](https://github.com/ogcio/govie-ds/commit/efa41dfaa7419a81e9f18f5fb7220da350cec1c3))
- use variants for heading ([#311](https://github.com/ogcio/govie-ds/issues/311)) ([0a3914a](https://github.com/ogcio/govie-ds/commit/0a3914a7e450d9dadef4ca60da36b8b165031a1d))

### Bug Fixes

- height overflows on header ([#319](https://github.com/ogcio/govie-ds/issues/319)) ([7fd55c4](https://github.com/ogcio/govie-ds/commit/7fd55c4b1bc687a115b33db54490622a9438b82a))

## [0.20.1](https://github.com/ogcio/govie-ds/compare/react-v0.20.0...react-v0.20.1) (2024-11-04)

### Bug Fixes

- update symbols font ([#309](https://github.com/ogcio/govie-ds/issues/309)) ([c2a6210](https://github.com/ogcio/govie-ds/commit/c2a6210f142524474518c977cb30f34b66319934))

## [0.20.0](https://github.com/ogcio/govie-ds/compare/react-v0.19.0...react-v0.20.0) (2024-10-31)

### Features

- add `ComboBox` ([#301](https://github.com/ogcio/govie-ds/issues/301)) ([8f1d37d](https://github.com/ogcio/govie-ds/commit/8f1d37da6c3b3a20fe3ae8328e2f485f818d5a6e))
- chip component ([#303](https://github.com/ogcio/govie-ds/issues/303)) ([37a6697](https://github.com/ogcio/govie-ds/commit/37a66970ba43d208768c6294d20a867a8edcb373))

## [0.19.0](https://github.com/ogcio/govie-ds/compare/react-v0.18.0...react-v0.19.0) (2024-10-28)

### Features

- adding focus state ([#300](https://github.com/ogcio/govie-ds/issues/300)) ([9b1b2c2](https://github.com/ogcio/govie-ds/commit/9b1b2c209522f8f1bd9f9383c86e327544c3a214))
- improve accessibility tests ([#299](https://github.com/ogcio/govie-ds/issues/299)) ([6561fe8](https://github.com/ogcio/govie-ds/commit/6561fe842b6d5d28e32cf3aebe61526da4b1c5ef))

## [0.18.0](https://github.com/ogcio/govie-ds/compare/react-v0.17.1...react-v0.18.0) (2024-10-22)

### Features

- add `cookie banner` ([#296](https://github.com/ogcio/govie-ds/issues/296)) ([a100630](https://github.com/ogcio/govie-ds/commit/a100630fdae429b8fa9d4df63afa38665af06d66))
- add `modal`, `iconButton` components ([#290](https://github.com/ogcio/govie-ds/issues/290)) ([42efc3a](https://github.com/ogcio/govie-ds/commit/42efc3a226a1eac09a1765d2b16e13af51ef5dab))
- add list ([#297](https://github.com/ogcio/govie-ds/issues/297)) ([192941f](https://github.com/ogcio/govie-ds/commit/192941fce9331cf6feb1936a988f182bd1eb0284))
- maxChars prop for textarea ([#294](https://github.com/ogcio/govie-ds/issues/294)) ([0c69bf7](https://github.com/ogcio/govie-ds/commit/0c69bf7209bc2255b0e70daafab0bed78ab6d976))
- update HTML and React Card component with Inset, Tag, Action and Subheading ([#293](https://github.com/ogcio/govie-ds/issues/293)) ([b82820d](https://github.com/ogcio/govie-ds/commit/b82820dfa7845940c750ea79e75d39913a1c5016))

## [0.17.1](https://github.com/ogcio/govie-ds/compare/react-v0.17.0...react-v0.17.1) (2024-10-16)

### Bug Fixes

- hide menu if navlinks is empty ([028c3bf](https://github.com/ogcio/govie-ds/commit/028c3bf74e73410b2016c7d69cb1cf5ba6331871))

## [0.17.0](https://github.com/ogcio/govie-ds/compare/react-v0.16.0...react-v0.17.0) (2024-10-16)

### Features

- add react `Card` component ([#285](https://github.com/ogcio/govie-ds/issues/285)) ([151aeed](https://github.com/ogcio/govie-ds/commit/151aeeda980f9d7fe8032109614804e4ddda5320))
- addition of `html` and `govieCard` card components ([#288](https://github.com/ogcio/govie-ds/issues/288)) ([c1e4b5c](https://github.com/ogcio/govie-ds/commit/c1e4b5c01a9908712e2516079ebded597f5751cf))
- radio component ([#279](https://github.com/ogcio/govie-ds/issues/279)) ([1067f5c](https://github.com/ogcio/govie-ds/commit/1067f5c16df7a359db4df2718a8d318134087e2a))

## [0.16.0](https://github.com/ogcio/govie-ds/compare/react-v0.15.1...react-v0.16.0) (2024-10-11)

### Features

- unify footer structure ([#284](https://github.com/ogcio/govie-ds/issues/284)) ([0ee181f](https://github.com/ogcio/govie-ds/commit/0ee181fb81b5d4d5bb75b90d0e9f521827d8a9bb))
- unify header structure ([#278](https://github.com/ogcio/govie-ds/issues/278)) ([bb0c88d](https://github.com/ogcio/govie-ds/commit/bb0c88d45f747ab1dadde686492e80445ba23c39))

## [0.15.1](https://github.com/ogcio/govie-ds/compare/react-v0.15.0...react-v0.15.1) (2024-10-10)

### Bug Fixes

- match the id of select with for attr ([#280](https://github.com/ogcio/govie-ds/issues/280)) ([44f5d0d](https://github.com/ogcio/govie-ds/commit/44f5d0d220df7a15f8c6551ff6a6e24b513bdfe3))

## [0.15.0](https://github.com/ogcio/govie-ds/compare/react-v0.14.1...react-v0.15.0) (2024-10-09)

### Features

- add `govieTag` & `Tag` component for HTML and React respectively ([#265](https://github.com/ogcio/govie-ds/issues/265)) ([b7d65b1](https://github.com/ogcio/govie-ds/commit/b7d65b1c7bd59a39c46b7db6026cbb6e1c2a2b8f))
- react button component ([#268](https://github.com/ogcio/govie-ds/issues/268)) ([e542542](https://github.com/ogcio/govie-ds/commit/e5425421250ab44cfec37ecc2577b15ae3af65c3))

### Bug Fixes

- checkboxes spacing ([ba5e25e](https://github.com/ogcio/govie-ds/commit/ba5e25e8458ec2bcd573ad2fa6987832b8aca74f))
- header improvements ([#269](https://github.com/ogcio/govie-ds/issues/269)) ([7dfd240](https://github.com/ogcio/govie-ds/commit/7dfd240ed49f1c8d629ae22cb910f736de62598c))
- header responsiveness ([#276](https://github.com/ogcio/govie-ds/issues/276)) ([69df71a](https://github.com/ogcio/govie-ds/commit/69df71a4478308fbf34c35cb1669b86c7704f0a7))
- header separator ([34e6525](https://github.com/ogcio/govie-ds/commit/34e6525c4b83814c00db921f872768086e2287c5))
- heading sizes ([e327694](https://github.com/ogcio/govie-ds/commit/e327694638323d883d7aa516a5410bf2c31254bc))
- icon button ([#272](https://github.com/ogcio/govie-ds/issues/272)) ([abb1aab](https://github.com/ogcio/govie-ds/commit/abb1aab9805ee9e1c6a75298f7e8fec1c565fc1a))
- improve heading ([#262](https://github.com/ogcio/govie-ds/issues/262)) ([c816e75](https://github.com/ogcio/govie-ds/commit/c816e75d0cfe029cce75535517c4b54738c1600a))
- label spacing in inputs ([6ba9906](https://github.com/ogcio/govie-ds/commit/6ba9906b67442fed9b6484c962b743745eac3abd))
- label spacing in inputs ([#277](https://github.com/ogcio/govie-ds/issues/277)) ([535b04d](https://github.com/ogcio/govie-ds/commit/535b04d60721dd4efd7ec2b6eda4a658767bde1b))
- remove classname and icon button from component ([#275](https://github.com/ogcio/govie-ds/issues/275)) ([14c070b](https://github.com/ogcio/govie-ds/commit/14c070bfe1a57a2a0233867c317bdf6dbd01ddd1))
- review header ([#271](https://github.com/ogcio/govie-ds/issues/271)) ([3371e03](https://github.com/ogcio/govie-ds/commit/3371e0397bdcd19ba19b6254946b8cbfc311e021))
- typography ([#267](https://github.com/ogcio/govie-ds/issues/267)) ([bcdbac6](https://github.com/ogcio/govie-ds/commit/bcdbac66a46fe9ac56b920a0b39c9c2fefd78581))
- ui review ([#274](https://github.com/ogcio/govie-ds/issues/274)) ([336e0f9](https://github.com/ogcio/govie-ds/commit/336e0f943ce8ddf24cf1c11d86b8f1f2fb28bf27))
- update type on input ([#259](https://github.com/ogcio/govie-ds/issues/259)) ([aee9c00](https://github.com/ogcio/govie-ds/commit/aee9c001433df5ef69a1f0a575f327cd2a6cdfe0))

## [0.14.1](https://github.com/ogcio/govie-ds/compare/react-v0.14.0...react-v0.14.1) (2024-10-03)

### Bug Fixes

- add server action support ([#260](https://github.com/ogcio/govie-ds/issues/260)) ([2c68b05](https://github.com/ogcio/govie-ds/commit/2c68b051b8f1557f5aaedb09ee809b73a970fa40))
- remove undefined from paragraph ([bfd0871](https://github.com/ogcio/govie-ds/commit/bfd0871771ed82e3fcc0f29429f0d8577e38359e))

## [0.14.0](https://github.com/ogcio/govie-ds/compare/react-v0.13.1...react-v0.14.0) (2024-10-02)

### Features

- add file upload component ([#247](https://github.com/ogcio/govie-ds/issues/247)) ([8f73a13](https://github.com/ogcio/govie-ds/commit/8f73a1334703324315a63d4a6069d5de1dddcba1))
- add html file-upload component ([#254](https://github.com/ogcio/govie-ds/issues/254)) ([dcce995](https://github.com/ogcio/govie-ds/commit/dcce99568c9ff53f70dbc663fbcac55bdbfe9ead))

### Bug Fixes

- improve link doc with tabs ([#252](https://github.com/ogcio/govie-ds/issues/252)) ([6925f88](https://github.com/ogcio/govie-ds/commit/6925f88ee92b7fbc717731cb550a7fe5efa636c4))
- send formdata on submit and add search url prop ([#251](https://github.com/ogcio/govie-ds/issues/251)) ([0f49978](https://github.com/ogcio/govie-ds/commit/0f499783e4d6a4a5873c3485656a7a67d1280e8a))

## [0.13.1](https://github.com/ogcio/govie-ds/compare/react-v0.13.0...react-v0.13.1) (2024-09-30)

### Bug Fixes

- add table export ([3a85f42](https://github.com/ogcio/govie-ds/commit/3a85f42b13fa4c0af9b930c4108aba032156d301))

## [0.13.0](https://github.com/ogcio/govie-ds/compare/react-v0.12.0...react-v0.13.0) (2024-09-27)

### Features

- add tabs for react ([#228](https://github.com/ogcio/govie-ds/issues/228)) ([8f676ee](https://github.com/ogcio/govie-ds/commit/8f676eeeb269e90ec1ddb1dff4a3c1915f234496))
- add tabs to global html ([#238](https://github.com/ogcio/govie-ds/issues/238)) ([8d8cb9b](https://github.com/ogcio/govie-ds/commit/8d8cb9b637504dfad6b85e0c845a207e262bd89f))
- implement react checkbox component ([#233](https://github.com/ogcio/govie-ds/issues/233)) ([aa18178](https://github.com/ogcio/govie-ds/commit/aa181785fe5dcabeb282f27f96694a9f375d040e))
- react select component ([#240](https://github.com/ogcio/govie-ds/issues/240)) ([b9c16cb](https://github.com/ogcio/govie-ds/commit/b9c16cb01cbfc3c4a451aa0e09e30cc15a53c28e))

### Bug Fixes

- set default font family and colour ([#239](https://github.com/ogcio/govie-ds/issues/239)) ([aeaeda0](https://github.com/ogcio/govie-ds/commit/aeaeda0d55e4ad969d5eba8df48ac5cacb8123bf))
- uniform styles ([9b85919](https://github.com/ogcio/govie-ds/commit/9b85919d4524f30dc54b61ccfed2ba98b8b5f2a7))
- update package name ([33acc7d](https://github.com/ogcio/govie-ds/commit/33acc7dd9c778878d5cf1bf117c5c8d8328eb811))
- update package naming ([08ed366](https://github.com/ogcio/govie-ds/commit/08ed3661c79e824cfa9ab042eb0889f58bebc0e7))
- update package naming ([2086e6f](https://github.com/ogcio/govie-ds/commit/2086e6f589401d644e10b0cd0532cdc446c9c7e1))
- update react logo ([#229](https://github.com/ogcio/govie-ds/issues/229)) ([e5dcd18](https://github.com/ogcio/govie-ds/commit/e5dcd182518face44698b09ca9786d88cf969b18))

## [0.12.0](https://github.com/ogcio/govie-ds/compare/ds-v0.11.0...ds-v0.12.0) (2024-09-27)

### Features

- add tabs for react ([#228](https://github.com/ogcio/govie-ds/issues/228)) ([8f676ee](https://github.com/ogcio/govie-ds/commit/8f676eeeb269e90ec1ddb1dff4a3c1915f234496))
- add tabs to global html ([#238](https://github.com/ogcio/govie-ds/issues/238)) ([8d8cb9b](https://github.com/ogcio/govie-ds/commit/8d8cb9b637504dfad6b85e0c845a207e262bd89f))
- implement react checkbox component ([#233](https://github.com/ogcio/govie-ds/issues/233)) ([aa18178](https://github.com/ogcio/govie-ds/commit/aa181785fe5dcabeb282f27f96694a9f375d040e))
- react select component ([#240](https://github.com/ogcio/govie-ds/issues/240)) ([b9c16cb](https://github.com/ogcio/govie-ds/commit/b9c16cb01cbfc3c4a451aa0e09e30cc15a53c28e))

### Bug Fixes

- set default font family and colour ([#239](https://github.com/ogcio/govie-ds/issues/239)) ([aeaeda0](https://github.com/ogcio/govie-ds/commit/aeaeda0d55e4ad969d5eba8df48ac5cacb8123bf))
- update react logo ([#229](https://github.com/ogcio/govie-ds/issues/229)) ([e5dcd18](https://github.com/ogcio/govie-ds/commit/e5dcd182518face44698b09ca9786d88cf969b18))

## [0.11.0](https://github.com/ogcio/govie-ds/compare/@govie-react/ds-0.10.0...@govie-react/ds-0.11.0) (2024-09-20)

### Dependency Updates

- `@ogcio/design-system-tailwind` updated to version `0.7.0`

### Bug Fixes

- phase banner component ([#220](https://github.com/ogcio/govie-ds/issues/220)) ([924d565](https://github.com/ogcio/govie-ds/commit/924d565be724426a1231c3dbaf7754add0e601aa))
- update paragraph font sizes after review ([#214](https://github.com/ogcio/govie-ds/issues/214)) ([5ac3adb](https://github.com/ogcio/govie-ds/commit/5ac3adb5a3139297a52514ee8c9c66be9bdc51ea))

### Features

- add blockquote component ([#218](https://github.com/ogcio/govie-ds/issues/218)) ([756487d](https://github.com/ogcio/govie-ds/commit/756487d9daffc9528505d65b90906d28a9f091f0))
- add react textarea component ([#226](https://github.com/ogcio/govie-ds/issues/226)) ([a14c21c](https://github.com/ogcio/govie-ds/commit/a14c21c72959306e1aa7990f8f1d9acbc4117a71))
- add section break component ([#219](https://github.com/ogcio/govie-ds/issues/219)) ([5dffc20](https://github.com/ogcio/govie-ds/commit/5dffc201c67308b873880c197c3a63bbcc920809))
- add text input along with label, hint-text, error-text and form-group components. ([#212](https://github.com/ogcio/govie-ds/issues/212)) ([4ce451f](https://github.com/ogcio/govie-ds/commit/4ce451f3b295c1e2e6284a3cc93a401abfd02ad0))
- paragraph improvements ([#223](https://github.com/ogcio/govie-ds/issues/223)) ([e835d53](https://github.com/ogcio/govie-ds/commit/e835d5320fe8e4a2c91381437294bb2b5e803f39))
- react header component ([#210](https://github.com/ogcio/govie-ds/issues/210)) ([7ea90ef](https://github.com/ogcio/govie-ds/commit/7ea90ef549327d10b6e954d0b1bf8c3e4d3a2966))
- react table components ([#215](https://github.com/ogcio/govie-ds/issues/215)) ([fe6a143](https://github.com/ogcio/govie-ds/commit/fe6a143b2650993f01b3cce7307c4bc3e9ff22ab))

## [0.10.0](https://github.com/ogcio/govie-ds/compare/@govie-react/ds-0.9.0...@govie-react/ds-0.10.0) (2024-09-13)

### Features

- use icon font from material design ([#209](https://github.com/ogcio/govie-ds/issues/209)) ([41a4b18](https://github.com/ogcio/govie-ds/commit/41a4b189c68625707c4886038dc3e091481b86c9))

## [0.9.0](https://github.com/ogcio/govie-ds/compare/@govie-react/ds-0.8.2...@govie-react/ds-0.9.0) (2024-09-10)

## [0.8.2](https://github.com/ogcio/govie-ds/compare/@govie-react/ds-0.8.1...@govie-react/ds-0.8.2) (2024-09-10)

### Dependency Updates

- `@ogcio/design-system-tailwind` updated to version `0.5.3`

## [0.8.1](https://github.com/ogcio/govie-ds/compare/@govie-react/ds-0.8.0...@govie-react/ds-0.8.1) (2024-09-09)

### Dependency Updates

- `@ogcio/design-system-tailwind` updated to version `0.5.2`
- `@ogcio/design-system-tokens` updated to version `0.4.1`

### Features

- paragraph component ([#195](https://github.com/ogcio/govie-ds/issues/195)) ([7794355](https://github.com/ogcio/govie-ds/commit/77943552d36c71de8cd237d64c52537347b0497d))

## [0.8.0](https://github.com/ogcio/govie-ds/compare/@govie-react/ds-0.7.7...@govie-react/ds-0.8.0) (2024-08-06)

### Dependency Updates

- `@ogcio/design-system-eslint-config` updated to version `0.2.0`
- `@ogcio/design-system-tokens` updated to version `0.4.0`

### Features

- add html package ([#145](https://github.com/ogcio/govie-ds/issues/145)) ([1d35bd1](https://github.com/ogcio/govie-ds/commit/1d35bd17900468863403333f77c855e5d92f3458))

## [0.7.7](https://github.com/ogcio/govie-ds/compare/@govie-react/ds-0.7.6...@govie-react/ds-0.7.7) (2024-08-02)

### Dependency Updates

- `@ogcio/design-system-tokens` updated to version `0.3.4`

### Bug Fixes

- update css variable names ([#144](https://github.com/ogcio/govie-ds/issues/144)) ([898f5aa](https://github.com/ogcio/govie-ds/commit/898f5aa8248f92caf20c80e6a63346cc207341fb))

## [0.7.6](https://github.com/ogcio/govie-ds/compare/@govie-react/ds-0.7.5...@govie-react/ds-0.7.6) (2024-07-31)

### Dependency Updates

- `@ogcio/design-system-eslint-config` updated to version `0.1.2`
- `@ogcio/design-system-prettier-config` updated to version `0.0.2`
- `@ogcio/design-system-tokens` updated to version `0.3.3`

## [0.7.5](https://github.com/ogcio/govie-ds/compare/@govie-react/ds-0.7.4...@govie-react/ds-0.7.5) (2024-07-23)

### Dependency Updates

- `@ogcio/design-system-tokens` updated to version `0.3.2`

## [0.7.4](https://github.com/ogcio/govie-ds/compare/@govie-react/ds-0.7.3...@govie-react/ds-0.7.4) (2024-07-23)

### Bug Fixes

- add home aria label ([#131](https://github.com/ogcio/govie-ds/issues/131)) ([b7b1f80](https://github.com/ogcio/govie-ds/commit/b7b1f801fb3e6cfa6030ffa9c4c100d29beda31e))

## [0.7.3](https://github.com/ogcio/govie-ds/compare/@govie-react/ds-0.7.2...@govie-react/ds-0.7.3) (2024-07-22)

### Bug Fixes

- update heading and body size ([#128](https://github.com/ogcio/govie-ds/issues/128)) ([8e5f1d2](https://github.com/ogcio/govie-ds/commit/8e5f1d21d436bc26081f35f09cb7774cf98137bc))

## [0.7.2](https://github.com/ogcio/govie-ds/compare/@govie-react/ds-0.7.1...@govie-react/ds-0.7.2) (2024-07-22)

## [0.7.1](https://github.com/ogcio/govie-ds/compare/@govie-react/ds-0.7.0...@govie-react/ds-0.7.1) (2024-07-17)

### Bug Fixes

- update clip path ([#116](https://github.com/ogcio/govie-ds/issues/116)) ([3babcc5](https://github.com/ogcio/govie-ds/commit/3babcc5ad7ad95d9f6808bba2041521058bfc33c))

## [0.7.0](https://github.com/ogcio/govie-ds/compare/@govie-react/ds-0.6.1...@govie-react/ds-0.7.0) (2024-07-17)

### Features

- add link as ([#115](https://github.com/ogcio/govie-ds/issues/115)) ([defc7bc](https://github.com/ogcio/govie-ds/commit/defc7bcbb3b3c987969e046e64b0f044ee1960f1))

## [0.6.1](https://github.com/ogcio/govie-ds/compare/@govie-react/ds-0.6.0...@govie-react/ds-0.6.1) (2024-07-15)

### Bug Fixes

- update header logo ([#111](https://github.com/ogcio/govie-ds/issues/111)) ([b02d184](https://github.com/ogcio/govie-ds/commit/b02d184c9c0e7e9603cc2df319cc641f8a45d702))

## [0.6.0](https://github.com/ogcio/govie-ds/compare/@govie-react/ds-0.5.3...@govie-react/ds-0.6.0) (2024-07-15)

### Features

- add phase banner ([#109](https://github.com/ogcio/govie-ds/issues/109)) ([f4110a8](https://github.com/ogcio/govie-ds/commit/f4110a85f7cf1f8d6b5a6b5798c91f14a409ff75))

## [0.5.3](https://github.com/ogcio/govie-ds/compare/@govie-react/ds-0.5.2...@govie-react/ds-0.5.3) (2024-07-04)

### Bug Fixes

- update reset path ([#103](https://github.com/ogcio/govie-ds/issues/103)) ([6e90d87](https://github.com/ogcio/govie-ds/commit/6e90d8792bba825a273f06d3649556ec54415202))

## [0.5.2](https://github.com/ogcio/govie-ds/compare/@govie-react/ds-0.5.1...@govie-react/ds-0.5.2) (2024-07-04)

### Dependency Updates

- `@ogcio/design-system-tokens` updated to version `0.3.1`

## [0.5.1](https://github.com/ogcio/govie-ds/compare/@govie-react/ds-0.5.0...@govie-react/ds-0.5.1) (2024-07-03)

### Bug Fixes

- add header links ([#99](https://github.com/ogcio/govie-ds/issues/99)) ([0172fbd](https://github.com/ogcio/govie-ds/commit/0172fbd1720a716fc34e5fc3c24d5799831d033a))

## [0.5.0](https://github.com/ogcio/govie-ds/compare/@govie-react/ds-0.4.0...@govie-react/ds-0.5.0) (2024-07-02)

### Features

- add footer component ([#98](https://github.com/ogcio/govie-ds/issues/98)) ([fa0b0a2](https://github.com/ogcio/govie-ds/commit/fa0b0a2bc0fa7058870217a21947448febb934bc))

## [0.4.0](https://github.com/ogcio/govie-ds/compare/@govie-react/ds-0.3.0...@govie-react/ds-0.4.0) (2024-07-02)

### Features

- add icon button ([#97](https://github.com/ogcio/govie-ds/issues/97)) ([a60b950](https://github.com/ogcio/govie-ds/commit/a60b950bcbdb6014ecb73746618bdf8db94a7c1d))

## [0.3.0](https://github.com/ogcio/govie-ds/compare/@govie-react/ds-0.2.1...@govie-react/ds-0.3.0) (2024-07-02)

### Features

- add icon component ([#96](https://github.com/ogcio/govie-ds/issues/96)) ([025a5b6](https://github.com/ogcio/govie-ds/commit/025a5b6b3969aab96561459d5081ae56ff8f39c2))

## [0.2.1](https://github.com/ogcio/govie-ds/compare/@govie-react/ds-0.2.0...@govie-react/ds-0.2.1) (2024-07-01)

### Dependency Updates

- `@ogcio/design-system-tokens` updated to version `0.3.0`

## [0.2.0](https://github.com/ogcio/govie-ds/compare/@govie-react/ds-0.1.8...@govie-react/ds-0.2.0) (2024-07-01)

### Dependency Updates

- `@ogcio/design-system-tokens` updated to version `0.2.0`

### Features

- add link ([#94](https://github.com/ogcio/govie-ds/issues/94)) ([0829761](https://github.com/ogcio/govie-ds/commit/082976131495f029bbdf7d3ef3dbb3e80d460c4a))

## [0.1.8](https://github.com/ogcio/govie-ds/compare/@govie-react/ds-0.1.7...@govie-react/ds-0.1.8) (2024-06-28)

### Bug Fixes

- update font ([#92](https://github.com/ogcio/govie-ds/issues/92)) ([69c8f92](https://github.com/ogcio/govie-ds/commit/69c8f9236562a2b2f79467441aa0a9a164a238a8))

## [0.1.7](https://github.com/ogcio/govie-ds/compare/@govie-react/ds-0.1.6...@govie-react/ds-0.1.7) (2024-06-27)

## [0.1.6](https://github.com/ogcio/govie-ds/compare/@govie-react/ds-0.1.5...@govie-react/ds-0.1.6) (2024-06-26)

### Bug Fixes

- add header export ([#90](https://github.com/ogcio/govie-ds/issues/90)) ([64dd59d](https://github.com/ogcio/govie-ds/commit/64dd59dd5ec2b3ba1d8d0d0db569491eaec0ef3b))

## [0.1.5](https://github.com/ogcio/govie-ds/compare/@govie-react/ds-0.1.4...@govie-react/ds-0.1.5) (2024-06-26)

### Dependency Updates

- `@ogcio/design-system-tokens` updated to version `0.1.5`

## [0.1.4](https://github.com/ogcio/govie-ds/compare/@govie-react/ds-0.1.3...@govie-react/ds-0.1.4) (2024-06-26)

### Dependency Updates

- `@ogcio/design-system-eslint-config` updated to version `0.1.0`
- `@ogcio/design-system-prettier-config` updated to version `0.0.1`
- `@ogcio/design-system-tokens` updated to version `0.1.4`

## [0.1.3](https://github.com/ogcio/govie-ds/compare/@govie-react/ds-0.1.2...@govie-react/ds-0.1.3) (2024-06-26)

### Dependency Updates

- `@ogcio/design-system-tokens` updated to version `0.1.3`

## [0.1.2](https://github.com/ogcio/govie-ds/compare/@govie-react/ds-0.1.1...@govie-react/ds-0.1.2) (2024-06-26)

### Dependency Updates

- `@ogcio/design-system-tokens` updated to version `0.1.2`

## [0.1.1](https://github.com/ogcio/govie-ds/compare/@govie-react/ds-0.1.0...@govie-react/ds-0.1.1) (2024-06-26)

### Dependency Updates

- `@ogcio/design-system-tokens` updated to version `0.1.1`

# 0.1.0 (2024-06-26)

### Dependency Updates

- `@ogcio/design-system-eslint-config` updated to version `0.1.0`
- `@ogcio/design-system-prettier-config` updated to version `0.0.1`
- `@ogcio/design-system-tokens` updated to version `0.1.0`

### Bug Fixes

- add text margin ([#79](https://github.com/ogcio/govie-ds/issues/79)) ([1db3956](https://github.com/ogcio/govie-ds/commit/1db3956a2056e5bbf393bae95b9b0ebea430d8a8))
- update paragraph margin ([#80](https://github.com/ogcio/govie-ds/issues/80)) ([b634c8e](https://github.com/ogcio/govie-ds/commit/b634c8e2033a8a4419130d3ce26a61b54e6b656f))
- update semantic text scale ([#77](https://github.com/ogcio/govie-ds/issues/77)) ([07053e8](https://github.com/ogcio/govie-ds/commit/07053e8f070a8a1646f027e5a6c692d5724359b4))
- update typography usage ([#76](https://github.com/ogcio/govie-ds/issues/76)) ([f9220a2](https://github.com/ogcio/govie-ds/commit/f9220a2b4b130040a2eaa75a61de8017acdfbb29))

### Features

- add heading component ([#71](https://github.com/ogcio/govie-ds/issues/71)) ([f1b7af6](https://github.com/ogcio/govie-ds/commit/f1b7af6e9f44ef38651f4b9670f3f50cfddcfa2e))
- add paragraph component ([#75](https://github.com/ogcio/govie-ds/issues/75)) ([95d451c](https://github.com/ogcio/govie-ds/commit/95d451c5c7349726613ba0d67d14947ea0164109))
- add react header ([#78](https://github.com/ogcio/govie-ds/issues/78)) ([b01fdfc](https://github.com/ogcio/govie-ds/commit/b01fdfc85aa94b51b4734a3c1c1e72235c2b8630))
- add react package ([#70](https://github.com/ogcio/govie-ds/issues/70)) ([4476d78](https://github.com/ogcio/govie-ds/commit/4476d784b0f2a35fd63293d952ea50c0832ca511))
