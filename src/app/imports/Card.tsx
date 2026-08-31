import svgPaths from "./svg-3smg0hakeb";

function CardTitle() {
  return (
    <div className="basis-0 grow h-[17.5px] min-h-px min-w-px relative shrink-0" data-name="CardTitle">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[17.5px] left-0 not-italic text-[12.25px] text-neutral-950 text-nowrap top-[0.5px] tracking-[-0.0179px] whitespace-pre">Primates</p>
    </div>
  );
}

function Badge() {
  return (
    <div className="bg-[#eceef2] h-[19.5px] relative rounded-[6.75px] shrink-0 w-[22.57px]" data-name="Badge">
      <div className="box-border content-stretch flex gap-[3.5px] h-[19.5px] items-center justify-center overflow-clip px-[8px] py-[2.75px] relative rounded-[inherit] w-[22.57px]">
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[14px] not-italic relative shrink-0 text-[#030213] text-[10.5px] text-nowrap tracking-[0.0923px] whitespace-pre">2</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[6.75px]" />
    </div>
  );
}

function Container() {
  return (
    <div className="content-center flex flex-wrap gap-[7px] items-center relative shrink-0 w-full" data-name="Container">
      <CardTitle />
      <Badge />
    </div>
  );
}

function CardDescription() {
  return (
    <div className="h-[14px] relative shrink-0 w-full" data-name="CardDescription">
      <p className="[white-space-collapse:collapse] absolute font-['Inter:Regular',sans-serif] font-normal leading-[14px] left-0 not-italic overflow-ellipsis overflow-hidden right-0 text-[#717182] text-[10.5px] text-nowrap top-0 tracking-[0.0923px]">Primates including humans, apes, monkeys</p>
    </div>
  );
}

function Container1() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[3.5px] items-start relative w-full">
        <Container />
        <CardDescription />
      </div>
    </div>
  );
}

function Icon() {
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

function Button() {
  return (
    <div className="relative rounded-[6.75px] shrink-0 size-[21px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[21px]">
        <Icon />
      </div>
    </div>
  );
}

function Icon1() {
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

function Button1() {
  return (
    <div className="relative rounded-[6.75px] shrink-0 size-[21px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[21px]">
        <Icon1 />
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="absolute bg-[#e9ebef] h-[21px] opacity-0 right-0 top-0 w-[63px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[3.5px] h-[21px] items-start justify-end relative w-[63px]">
        <Button />
        <Button1 />
      </div>
    </div>
  );
}

function TaxonomyItem() {
  return (
    <div className="relative shrink-0 w-full" data-name="TaxonomyItem">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-start justify-between relative w-full">
        <Container1 />
        <Container2 />
      </div>
    </div>
  );
}

function Icon2() {
  return (
    <div className="absolute left-[157px] size-[14px] top-[calc(50%-0.5px)] translate-y-[-50%]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d="M5.25 10.5L8.75 7L5.25 3.5" id="Vector" stroke="var(--stroke-0, #717182)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

export default function Card() {
  return (
    <div className="bg-white relative rounded-[12.75px] size-full" data-name="Card">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[12.75px]" />
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col items-start pl-[17px] pr-[25px] py-[21px] relative size-full">
          <TaxonomyItem />
          <Icon2 />
        </div>
      </div>
    </div>
  );
}