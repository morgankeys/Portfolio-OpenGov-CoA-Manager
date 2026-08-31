import svgPaths from "./svg-n16m039ja";

function SparklineChart() {
  return (
    <div className="absolute h-[33px] left-px top-[27px] w-[339px]" data-name="sparkline chart">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 339 33">
        <g clipPath="url(#clip0_191_122)" id="sparkline chart">
          <path d={svgPaths.p35e02c00} id="Path 52" stroke="var(--stroke-0, #9BCAE6)" strokeWidth="2" />
          <path clipRule="evenodd" d={svgPaths.p3e0d6600} fill="var(--fill-0, #CBE3F3)" fillRule="evenodd" id="fill" />
          <g clipPath="url(#clip1_191_122)" id="marker">
            <circle cx="162.5" cy="23.5" fill="var(--fill-0, white)" id="Oval 14 Copy" r="5" stroke="var(--stroke-0, #3192C7)" />
            <circle cx="162.5" cy="23.5" fill="var(--fill-0, #3192C7)" id="Oval 14" r="3.5" />
          </g>
          <path d="M269 32H339" id="Path 53" stroke="var(--stroke-0, #E5917F)" strokeWidth="2" />
        </g>
        <defs>
          <clipPath id="clip0_191_122">
            <rect fill="white" height="33" width="339" />
          </clipPath>
          <clipPath id="clip1_191_122">
            <rect fill="white" height="11" transform="translate(157 18)" width="11" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Tooltip() {
  return (
    <div className="absolute h-[14px] left-[120px] overflow-clip top-[24px] w-[88px]" data-name="tooltip">
      <div className="absolute bg-[#444444] h-[14px] left-0 rounded-[3px] top-0 w-[88px]" />
      <div className="absolute flex flex-col font-['Proxima_Nova:Regular',sans-serif] justify-end leading-[0] left-[4px] not-italic text-[9px] text-nowrap text-white top-[13px] translate-y-[-100%]">
        <p className="leading-[normal] whitespace-pre">2010: 7 Transactions</p>
      </div>
    </div>
  );
}

function Usage() {
  return (
    <div className="h-[79px] overflow-clip relative shrink-0 w-full" data-name="Usage">
      <div className="absolute flex flex-col font-['Proxima_Nova:Regular',sans-serif] justify-end leading-[0] left-px not-italic text-[11px] text-neutral-500 text-nowrap top-[79px] translate-y-[-100%]">
        <p className="leading-[normal] whitespace-pre">
          <span className="text-neutral-500">{`This node has appeared in 10 uploads. `}</span>
          <span className="text-[#3192c7]">View files</span>
        </p>
      </div>
      <SparklineChart />
      <p className="absolute font-['Proxima_Nova:Bold',sans-serif] leading-[normal] left-0 not-italic text-[#909090] text-[11px] text-nowrap top-0 whitespace-pre">
        <span className="tracking-[0.5px]">USAG</span>E
      </p>
      <Tooltip />
    </div>
  );
}

function Preview() {
  return (
    <div className="content-stretch flex font-['Proxima_Nova:Regular',sans-serif] gap-[24px] items-start leading-[0] not-italic overflow-clip relative shrink-0 text-[#444444] text-[13px] w-full" data-name="Preview">
      <div className="basis-0 grow leading-[1.3] min-h-px min-w-px relative shrink-0">
        <p className="mb-0 whitespace-pre-wrap">{`2015 Actual		`}</p>
        <p className="mb-0 whitespace-pre-wrap">{`2015 Budget		`}</p>
        <p className="mb-0">{`2014 Final Audit	`}</p>
        <p className="mb-0 whitespace-pre-wrap">{`2014 Actual		`}</p>
        <p className="whitespace-pre-wrap">{`2014 Budget		`}</p>
      </div>
      <div className="basis-0 grow leading-[1.3] min-h-px min-w-px relative shrink-0">
        <p className="mb-0">$ 5,675,309</p>
        <p className="mb-0">$ 5,675,309</p>
        <p className="mb-0">$ 5,675,309</p>
        <p className="mb-0">$ 5,675,309</p>
        <p>$ 5,675,309</p>
      </div>
    </div>
  );
}

function Btn() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 w-full" data-name="btn">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-between px-[13px] py-[11px] relative w-full">
          <div className="flex flex-col font-['Proxima_Nova:Regular',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[#444444] text-[13px] text-nowrap">
            <p className="leading-[normal] whitespace-pre">Preview in a report</p>
          </div>
          <div className="h-[9px] relative shrink-0 w-[4.999px]" data-name="Shape">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 9">
              <path clipRule="evenodd" d={svgPaths.p95302f0} fill="var(--fill-0, #737373)" fillRule="evenodd" id="Shape" />
            </svg>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#cccccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Btn1() {
  return (
    <div className="bg-white relative rounded-[4px] shrink-0 w-full" data-name="btn">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-between px-[13px] py-[11px] relative w-full">
          <div className="flex flex-col font-['Proxima_Nova:Regular',sans-serif] justify-end leading-[0] not-italic relative shrink-0 text-[#444444] text-[13px] text-nowrap">
            <p className="leading-[normal] whitespace-pre">See saved views that feature this node</p>
          </div>
          <div className="h-[9px] relative shrink-0 w-[4.999px]" data-name="Shape">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 9">
              <path clipRule="evenodd" d={svgPaths.p95302f0} fill="var(--fill-0, #737373)" fillRule="evenodd" id="Shape" />
            </svg>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#cccccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Actions() {
  return (
    <div className="content-stretch flex flex-col gap-[7px] items-start relative shrink-0 w-full" data-name="Actions">
      <Btn />
      <Btn1 />
    </div>
  );
}

function Content() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] h-[581px] items-center relative shrink-0 w-full" data-name="content">
      <div className="flex flex-col font-['Roboto:Regular',sans-serif] font-normal justify-end leading-[normal] not-italic relative shrink-0 text-[#909090] text-[0px] w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="font-['Proxima_Nova:Bold',sans-serif] mb-[4px] text-[11px] tracking-[0.5px]">PARENT</p>
        <p className="font-['Proxima_Nova:Regular',sans-serif] text-[#444444] text-[13px]">{`General City Departments `}</p>
      </div>
      <Usage />
      <Preview />
      <Actions />
      <div className="font-['Roboto:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#909090] text-[0px] w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="font-['Proxima_Nova:Bold',sans-serif] mb-[4px] text-[11px] tracking-[0.5px]">DESCRIPTION</p>
        <p className="font-['Proxima_Nova:Regular',sans-serif] text-[#444444] text-[13px]">Put a bird on it meggings bitters selvage, Pinterest bespoke messenger bag kale chips 3 wolf moon Tumblr pop-up Bushwick sartorial. Shoreditch wayfarers Neutra, Banksy authentic asymmetrical Etsy ugh meh polaroid sartorial.</p>
      </div>
      <div className="flex flex-col font-['Roboto:Regular',sans-serif] font-normal h-[65px] justify-end leading-[normal] not-italic relative shrink-0 text-[#909090] text-[0px] w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="font-['Proxima_Nova:Bold',sans-serif] mb-0 text-[11px] tracking-[0.5px]">ANNOTATION</p>
        <p className="font-['Proxima_Nova:Regular',sans-serif] text-[#444444] text-[13px]">3 wolf moon Tumblr pop-up Bushwick sartorial. Ugh meh Shoreditch wayfarers Neutra, Banksy nifty authentic asymmetrical Etsy ugh meh polaroid sartorial.</p>
      </div>
    </div>
  );
}

function Btn2() {
  return (
    <div className="basis-0 bg-white grow h-[33px] min-h-px min-w-px relative rounded-[4px] shrink-0" data-name="btn">
      <div className="h-[33px] overflow-clip relative rounded-[inherit] w-full">
        <div className="absolute flex flex-col font-['Proxima_Nova:Bold',sans-serif] justify-end leading-[0] left-[68px] not-italic text-[#3192c7] text-[13px] text-nowrap top-[25px] translate-y-[-100%]">
          <p className="leading-[normal] whitespace-pre">Edit</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#cccccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Btn3() {
  return (
    <div className="basis-0 bg-white grow h-[33px] min-h-px min-w-px relative rounded-[4px] shrink-0" data-name="btn">
      <div className="h-[33px] overflow-clip relative rounded-[inherit] w-full">
        <div className="absolute flex flex-col font-['Proxima_Nova:Bold',sans-serif] justify-end leading-[0] left-[67px] not-italic text-[#3192c7] text-[13px] text-nowrap top-[25px] translate-y-[-100%]">
          <p className="leading-[normal] whitespace-pre">Ignore</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#cccccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function BtnGroup() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-name="btn group">
      <Btn2 />
      <Btn3 />
    </div>
  );
}

function Body() {
  return (
    <div className="absolute content-stretch flex flex-col h-[697px] items-center justify-between left-[16px] overflow-clip top-[87px] w-[350px]" data-name="body">
      <Content />
      <BtnGroup />
    </div>
  );
}

function Code() {
  return (
    <div className="absolute h-[25px] left-[14px] overflow-clip top-[24px] w-[31px]" data-name="code">
      <div className="absolute bg-[#cbe3f3] h-[25px] left-0 rounded-[3px] top-0 w-[31px]" />
      <div className="absolute flex flex-col font-['PT_Mono:Bold',sans-serif] justify-end leading-[0] left-[7px] not-italic text-[#3192c7] text-[15px] text-nowrap top-[22px] translate-y-[-100%]">
        <p className="leading-[normal] whitespace-pre">02</p>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="absolute h-[71px] left-0 overflow-clip top-0 w-[382px]" data-name="header">
      <div className="absolute bg-[#f7f7f7] h-[71px] left-0 top-0 w-[382px]" data-name="subnav bg copy 2" />
      <div className="absolute flex flex-col font-['Proxima_Nova:Bold',sans-serif] justify-end leading-[0] left-[51px] not-italic text-[#3192c7] text-[18px] text-nowrap top-[48px] translate-y-[-100%]">
        <p className="leading-[normal] whitespace-pre">Building and Safety</p>
      </div>
      <Code />
      <div className="absolute left-[357.51px] size-[10.486px] top-[30.76px]" data-name="Shape">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 11">
          <path clipRule="evenodd" d={svgPaths.p376a2f00} fill="var(--fill-0, #909090)" fillRule="evenodd" id="Shape" />
        </svg>
      </div>
    </div>
  );
}

export default function Panel() {
  return (
    <div className="bg-white relative shadow-[1px_1px_4px_2px_rgba(204,204,204,0.5)] size-full" data-name="Panel">
      <Body />
      <Header />
    </div>
  );
}