import svgPaths from "./svg-hrvuf8bmdb";

function Container() {
  return (
    <div className="h-[14px] relative shrink-0 w-[56px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[14px] relative w-[56px]">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[14px] left-0 not-italic text-[#717182] text-[10.5px] text-nowrap top-0 tracking-[0.6173px] uppercase whitespace-pre">Animalia</p>
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d="M2.91667 7H11.0833" id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d="M7 2.91667V11.0833" id="Vector_2" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="relative rounded-[6.75px] shrink-0 size-[17.5px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[17.5px]">
        <Icon />
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="h-[17.5px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[7px] h-[17.5px] items-center px-[11px] py-0 relative w-full">
          <Container />
          <Button />
        </div>
      </div>
    </div>
  );
}

function CardTitle() {
  return (
    <div className="absolute h-[17.5px] left-0 top-px w-[53.063px]" data-name="CardTitle">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.5px] left-0 not-italic text-[12.25px] text-neutral-950 text-nowrap top-0 tracking-[-0.0179px] whitespace-pre">Chordata</p>
    </div>
  );
}

function Badge() {
  return (
    <div className="absolute bg-[#eceef2] h-[19.5px] left-[60.06px] rounded-[6.75px] top-0 w-[22.75px]" data-name="Badge">
      <div className="box-border content-stretch flex gap-[3.5px] h-[19.5px] items-center justify-center overflow-clip px-[8px] py-[2.75px] relative rounded-[inherit] w-[22.75px]">
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[14px] not-italic relative shrink-0 text-[#030213] text-[10.5px] text-nowrap tracking-[0.0923px] whitespace-pre">5</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[6.75px]" />
    </div>
  );
}

function Container2() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[160px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-full relative w-[160px]">
        <CardTitle />
        <Badge />
      </div>
    </div>
  );
}

function CardDescription() {
  return (
    <div className="h-[14px] relative shrink-0 w-[160px]" data-name="CardDescription">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[14px] overflow-clip relative rounded-[inherit] w-[160px]">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[14px] left-0 not-italic text-[#717182] text-[10.5px] top-0 tracking-[0.0923px] w-[161px]">Vertebrates and related animals</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col gap-[3.5px] h-[37px] items-start overflow-clip relative shrink-0 w-full" data-name="Container">
      <Container2 />
      <CardDescription />
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute content-stretch flex flex-col h-[37px] items-start left-0 overflow-clip top-0 w-[160px]" data-name="Container">
      <Container3 />
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_55_6239)" id="Icon">
          <path d={svgPaths.p24ca22c0} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
        <defs>
          <clipPath id="clip0_55_6239">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="relative rounded-[6.75px] shrink-0 size-[21px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[21px]">
        <Icon1 />
      </div>
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d="M2.91667 7H11.0833" id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d="M7 2.91667V11.0833" id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Button2() {
  return (
    <div className="relative rounded-[6.75px] shrink-0 size-[21px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[21px]">
        <Icon2 />
      </div>
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d="M1.75 3.5H12.25" id="Vector" stroke="var(--stroke-0, #D4183D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p6d98680} id="Vector_2" stroke="var(--stroke-0, #D4183D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p2f25b500} id="Vector_3" stroke="var(--stroke-0, #D4183D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d="M5.83333 6.41667V9.91667" id="Vector_4" stroke="var(--stroke-0, #D4183D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d="M8.16667 6.41667V9.91667" id="Vector_5" stroke="var(--stroke-0, #D4183D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Button3() {
  return (
    <div className="relative rounded-[6.75px] shrink-0 size-[21px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[21px]">
        <Icon3 />
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="absolute bg-[#e9ebef] box-border content-stretch flex gap-[3.5px] h-[21px] items-start justify-end left-[83px] opacity-0 pl-0 pr-[3.5px] py-0 top-0 w-[77px]" data-name="Container">
      <Button1 />
      <Button2 />
      <Button3 />
    </div>
  );
}

function TaxonomyItem() {
  return (
    <div className="h-[37px] overflow-clip relative shrink-0 w-[160px]" data-name="TaxonomyItem">
      <Container4 />
      <Container5 />
    </div>
  );
}

function Card() {
  return (
    <div className="bg-white relative rounded-[12.75px] shrink-0 w-full" data-name="Card">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-start px-[11px] py-[8px] relative w-full">
          <TaxonomyItem />
        </div>
      </div>
    </div>
  );
}

function CardTitle1() {
  return (
    <div className="absolute h-[17.5px] left-0 top-px w-[65.25px]" data-name="CardTitle">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.5px] left-0 not-italic text-[12.25px] text-neutral-950 text-nowrap top-0 tracking-[-0.0179px] whitespace-pre">Arthropoda</p>
    </div>
  );
}

function Badge1() {
  return (
    <div className="absolute bg-[#eceef2] h-[19.5px] left-[72.25px] rounded-[6.75px] top-0 w-[22.828px]" data-name="Badge">
      <div className="box-border content-stretch flex gap-[3.5px] h-[19.5px] items-center justify-center overflow-clip px-[8px] py-[2.75px] relative rounded-[inherit] w-[22.828px]">
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[14px] not-italic relative shrink-0 text-[#030213] text-[10.5px] text-nowrap tracking-[0.0923px] whitespace-pre">3</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[6.75px]" />
    </div>
  );
}

function Container6() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[160px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-full relative w-[160px]">
        <CardTitle1 />
        <Badge1 />
      </div>
    </div>
  );
}

function CardDescription1() {
  return (
    <div className="h-[14px] relative shrink-0 w-[160px]" data-name="CardDescription">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[14px] overflow-clip relative rounded-[inherit] w-[160px]">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[14px] left-0 not-italic text-[#717182] text-[10.5px] text-nowrap top-0 tracking-[0.0923px] whitespace-pre">Insects, spiders, crustaceans</p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col gap-[3.5px] h-[37px] items-start overflow-clip relative shrink-0 w-full" data-name="Container">
      <Container6 />
      <CardDescription1 />
    </div>
  );
}

function Container8() {
  return (
    <div className="absolute content-stretch flex flex-col h-[37px] items-start left-0 overflow-clip top-0 w-[160px]" data-name="Container">
      <Container7 />
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_55_6239)" id="Icon">
          <path d={svgPaths.p24ca22c0} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
        <defs>
          <clipPath id="clip0_55_6239">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Button4() {
  return (
    <div className="relative rounded-[6.75px] shrink-0 size-[21px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[21px]">
        <Icon4 />
      </div>
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d="M2.91667 7H11.0833" id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d="M7 2.91667V11.0833" id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Button5() {
  return (
    <div className="relative rounded-[6.75px] shrink-0 size-[21px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[21px]">
        <Icon5 />
      </div>
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d="M1.75 3.5H12.25" id="Vector" stroke="var(--stroke-0, #D4183D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p6d98680} id="Vector_2" stroke="var(--stroke-0, #D4183D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p2f25b500} id="Vector_3" stroke="var(--stroke-0, #D4183D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d="M5.83333 6.41667V9.91667" id="Vector_4" stroke="var(--stroke-0, #D4183D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d="M8.16667 6.41667V9.91667" id="Vector_5" stroke="var(--stroke-0, #D4183D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Button6() {
  return (
    <div className="relative rounded-[6.75px] shrink-0 size-[21px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[21px]">
        <Icon6 />
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="absolute bg-[#e9ebef] box-border content-stretch flex gap-[3.5px] h-[21px] items-start justify-end left-[83px] opacity-0 pl-0 pr-[3.5px] py-0 top-0 w-[77px]" data-name="Container">
      <Button4 />
      <Button5 />
      <Button6 />
    </div>
  );
}

function TaxonomyItem1() {
  return (
    <div className="h-[37px] overflow-clip relative shrink-0 w-[160px]" data-name="TaxonomyItem">
      <Container8 />
      <Container9 />
    </div>
  );
}

function Card1() {
  return (
    <div className="bg-white relative rounded-[12.75px] shrink-0 w-full" data-name="Card">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-start p-[11px] relative w-full">
          <TaxonomyItem1 />
        </div>
      </div>
    </div>
  );
}

function CardTitle2() {
  return (
    <div className="absolute h-[17.5px] left-0 top-px w-[51.172px]" data-name="CardTitle">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.5px] left-0 not-italic text-[12.25px] text-neutral-950 text-nowrap top-0 tracking-[-0.0179px] whitespace-pre">Mollusca</p>
    </div>
  );
}

function Badge2() {
  return (
    <div className="absolute bg-[#eceef2] h-[19.5px] left-[58.17px] rounded-[6.75px] top-0 w-[22.828px]" data-name="Badge">
      <div className="box-border content-stretch flex gap-[3.5px] h-[19.5px] items-center justify-center overflow-clip px-[8px] py-[2.75px] relative rounded-[inherit] w-[22.828px]">
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[14px] not-italic relative shrink-0 text-[#030213] text-[10.5px] text-nowrap tracking-[0.0923px] whitespace-pre">3</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[6.75px]" />
    </div>
  );
}

function Container10() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[160px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-full relative w-[160px]">
        <CardTitle2 />
        <Badge2 />
      </div>
    </div>
  );
}

function CardDescription2() {
  return (
    <div className="h-[14px] relative shrink-0 w-[160px]" data-name="CardDescription">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[14px] overflow-clip relative rounded-[inherit] w-[160px]">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[14px] left-0 not-italic text-[#717182] text-[10.5px] top-0 tracking-[0.0923px] w-[199px]">Mollusks including snails, clams, octopi</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-col gap-[3.5px] h-[37px] items-start overflow-clip relative shrink-0 w-full" data-name="Container">
      <Container10 />
      <CardDescription2 />
    </div>
  );
}

function Container12() {
  return (
    <div className="absolute content-stretch flex flex-col h-[37px] items-start left-0 overflow-clip top-0 w-[160px]" data-name="Container">
      <Container11 />
    </div>
  );
}

function Icon7() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_55_6239)" id="Icon">
          <path d={svgPaths.p24ca22c0} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
        <defs>
          <clipPath id="clip0_55_6239">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Button7() {
  return (
    <div className="relative rounded-[6.75px] shrink-0 size-[21px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[21px]">
        <Icon7 />
      </div>
    </div>
  );
}

function Icon8() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d="M2.91667 7H11.0833" id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d="M7 2.91667V11.0833" id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Button8() {
  return (
    <div className="relative rounded-[6.75px] shrink-0 size-[21px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[21px]">
        <Icon8 />
      </div>
    </div>
  );
}

function Icon9() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d="M1.75 3.5H12.25" id="Vector" stroke="var(--stroke-0, #D4183D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p6d98680} id="Vector_2" stroke="var(--stroke-0, #D4183D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p2f25b500} id="Vector_3" stroke="var(--stroke-0, #D4183D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d="M5.83333 6.41667V9.91667" id="Vector_4" stroke="var(--stroke-0, #D4183D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d="M8.16667 6.41667V9.91667" id="Vector_5" stroke="var(--stroke-0, #D4183D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Button9() {
  return (
    <div className="relative rounded-[6.75px] shrink-0 size-[21px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[21px]">
        <Icon9 />
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="absolute bg-[#e9ebef] box-border content-stretch flex gap-[3.5px] h-[21px] items-start justify-end left-[83px] opacity-0 pl-0 pr-[3.5px] py-0 top-0 w-[77px]" data-name="Container">
      <Button7 />
      <Button8 />
      <Button9 />
    </div>
  );
}

function TaxonomyItem2() {
  return (
    <div className="h-[37px] overflow-clip relative shrink-0 w-[160px]" data-name="TaxonomyItem">
      <Container12 />
      <Container13 />
    </div>
  );
}

function Card2() {
  return (
    <div className="bg-white relative rounded-[12.75px] shrink-0 w-full" data-name="Card">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-start p-[11px] relative w-full">
          <TaxonomyItem2 />
        </div>
      </div>
    </div>
  );
}

function CardTitle3() {
  return (
    <div className="absolute h-[17.5px] left-0 top-px w-[47.547px]" data-name="CardTitle">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.5px] left-0 not-italic text-[12.25px] text-neutral-950 text-nowrap top-0 tracking-[-0.0179px] whitespace-pre">Cnidaria</p>
    </div>
  );
}

function Badge3() {
  return (
    <div className="absolute bg-[#eceef2] h-[19.5px] left-[54.55px] rounded-[6.75px] top-0 w-[21.141px]" data-name="Badge">
      <div className="box-border content-stretch flex gap-[3.5px] h-[19.5px] items-center justify-center overflow-clip px-[8px] py-[2.75px] relative rounded-[inherit] w-[21.141px]">
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[14px] not-italic relative shrink-0 text-[#030213] text-[10.5px] text-nowrap tracking-[0.0923px] whitespace-pre">1</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[6.75px]" />
    </div>
  );
}

function Container14() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[160px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-full relative w-[160px]">
        <CardTitle3 />
        <Badge3 />
      </div>
    </div>
  );
}

function CardDescription3() {
  return (
    <div className="h-[14px] relative shrink-0 w-[160px]" data-name="CardDescription">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[14px] overflow-clip relative rounded-[inherit] w-[160px]">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[14px] left-0 not-italic text-[#717182] text-[10.5px] text-nowrap top-0 tracking-[0.0923px] whitespace-pre">Jellyfish, corals, sea anemones</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex flex-col gap-[3.5px] h-[37px] items-start overflow-clip relative shrink-0 w-full" data-name="Container">
      <Container14 />
      <CardDescription3 />
    </div>
  );
}

function Container16() {
  return (
    <div className="absolute content-stretch flex flex-col h-[37px] items-start left-0 overflow-clip top-0 w-[160px]" data-name="Container">
      <Container15 />
    </div>
  );
}

function Icon10() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_68_6200)" id="Icon">
          <path d={svgPaths.p3d6fe80} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
        <defs>
          <clipPath id="clip0_68_6200">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Button10() {
  return (
    <div className="relative rounded-[6.75px] shrink-0 size-[21px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[21px]">
        <Icon10 />
      </div>
    </div>
  );
}

function Icon11() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d="M2.91667 7H11.0833" id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d="M7 2.91667V11.0833" id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Button11() {
  return (
    <div className="relative rounded-[6.75px] shrink-0 size-[21px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[21px]">
        <Icon11 />
      </div>
    </div>
  );
}

function Icon12() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d="M1.75 3.5H12.25" id="Vector" stroke="var(--stroke-0, #D4183D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p6d98680} id="Vector_2" stroke="var(--stroke-0, #D4183D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p2f25b500} id="Vector_3" stroke="var(--stroke-0, #D4183D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d="M5.83333 6.41667V9.91667" id="Vector_4" stroke="var(--stroke-0, #D4183D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d="M8.16667 6.41667V9.91667" id="Vector_5" stroke="var(--stroke-0, #D4183D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Button12() {
  return (
    <div className="relative rounded-[6.75px] shrink-0 size-[21px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[21px]">
        <Icon12 />
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="absolute bg-[#e9ebef] box-border content-stretch flex gap-[3.5px] h-[21px] items-start justify-end left-[83px] opacity-0 pl-0 pr-[3.5px] py-0 top-0 w-[77px]" data-name="Container">
      <Button10 />
      <Button11 />
      <Button12 />
    </div>
  );
}

function TaxonomyItem3() {
  return (
    <div className="h-[37px] overflow-clip relative shrink-0 w-[160px]" data-name="TaxonomyItem">
      <Container16 />
      <Container17 />
    </div>
  );
}

function Card3() {
  return (
    <div className="bg-white relative rounded-[12.75px] shrink-0 w-full" data-name="Card">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-start p-[11px] relative w-full">
          <TaxonomyItem3 />
        </div>
      </div>
    </div>
  );
}

function CardTitle4() {
  return (
    <div className="absolute h-[17.5px] left-0 top-px w-[86.484px]" data-name="CardTitle">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.5px] left-0 not-italic text-[12.25px] text-neutral-950 text-nowrap top-0 tracking-[-0.0179px] whitespace-pre">Echinodermata</p>
    </div>
  );
}

function Badge4() {
  return (
    <div className="absolute bg-[#eceef2] h-[19.5px] left-[93.48px] rounded-[6.75px] top-0 w-[21.141px]" data-name="Badge">
      <div className="box-border content-stretch flex gap-[3.5px] h-[19.5px] items-center justify-center overflow-clip px-[8px] py-[2.75px] relative rounded-[inherit] w-[21.141px]">
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[14px] not-italic relative shrink-0 text-[#030213] text-[10.5px] text-nowrap tracking-[0.0923px] whitespace-pre">1</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[6.75px]" />
    </div>
  );
}

function Container18() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[160px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-full relative w-[160px]">
        <CardTitle4 />
        <Badge4 />
      </div>
    </div>
  );
}

function CardDescription4() {
  return (
    <div className="h-[14px] relative shrink-0 w-[160px]" data-name="CardDescription">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[14px] overflow-clip relative rounded-[inherit] w-[160px]">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[14px] left-0 not-italic text-[#717182] text-[10.5px] top-0 tracking-[0.0923px] w-[186px]">Starfish, sea urchins, sea cucumbers</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex flex-col gap-[3.5px] h-[37px] items-start overflow-clip relative shrink-0 w-full" data-name="Container">
      <Container18 />
      <CardDescription4 />
    </div>
  );
}

function Container20() {
  return (
    <div className="absolute content-stretch flex flex-col h-[37px] items-start left-0 overflow-clip top-0 w-[160px]" data-name="Container">
      <Container19 />
    </div>
  );
}

function Icon13() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_68_6200)" id="Icon">
          <path d={svgPaths.p3d6fe80} id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
        <defs>
          <clipPath id="clip0_68_6200">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Button13() {
  return (
    <div className="relative rounded-[6.75px] shrink-0 size-[21px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[21px]">
        <Icon13 />
      </div>
    </div>
  );
}

function Icon14() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d="M2.91667 7H11.0833" id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d="M7 2.91667V11.0833" id="Vector_2" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Button14() {
  return (
    <div className="relative rounded-[6.75px] shrink-0 size-[21px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[21px]">
        <Icon14 />
      </div>
    </div>
  );
}

function Icon15() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d="M1.75 3.5H12.25" id="Vector" stroke="var(--stroke-0, #D4183D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p6d98680} id="Vector_2" stroke="var(--stroke-0, #D4183D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p2f25b500} id="Vector_3" stroke="var(--stroke-0, #D4183D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d="M5.83333 6.41667V9.91667" id="Vector_4" stroke="var(--stroke-0, #D4183D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d="M8.16667 6.41667V9.91667" id="Vector_5" stroke="var(--stroke-0, #D4183D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Button15() {
  return (
    <div className="relative rounded-[6.75px] shrink-0 size-[21px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[21px]">
        <Icon15 />
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="absolute bg-[#e9ebef] box-border content-stretch flex gap-[3.5px] h-[21px] items-start justify-end left-[83px] opacity-0 pl-0 pr-[3.5px] py-0 top-0 w-[77px]" data-name="Container">
      <Button13 />
      <Button14 />
      <Button15 />
    </div>
  );
}

function TaxonomyItem4() {
  return (
    <div className="h-[37px] overflow-clip relative shrink-0 w-[160px]" data-name="TaxonomyItem">
      <Container20 />
      <Container21 />
    </div>
  );
}

function Card4() {
  return (
    <div className="bg-white relative rounded-[12.75px] shrink-0 w-full" data-name="Card">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-start p-[11px] relative w-full">
          <TaxonomyItem4 />
        </div>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Card />
      <Card1 />
      <Card2 />
      <Card3 />
      <Card4 />
    </div>
  );
}

export default function Container23() {
  return (
    <div className="content-stretch flex flex-col gap-[10.5px] items-start relative size-full" data-name="Container">
      <Container1 />
      <Container22 />
    </div>
  );
}