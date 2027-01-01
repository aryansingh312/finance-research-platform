import { aiInInvestingBlocks, aiInInvestingReadingTime, type ArticleBlock } from "@/data/ai-in-investing";
import { competitiveMoatsBlocks, competitiveMoatsReadingTime } from "@/data/competitive-moats";
import { behavioralBiasesBlocks, behavioralBiasesReadingTime } from "@/data/behavioral-biases";
import { paymentNetworksBlocks, paymentNetworksReadingTime } from "@/data/payment-networks";
import { networkEffectsBlocks, networkEffectsReadingTime } from "@/data/network-effects-paper";

export type ResearchStatus = "Complete" | "In progress";
export type ResearchReference = { title: string; detail: string; href?: string };

export type ResearchItem = {
  slug: string;
  type: "Flagship Project" | "Project" | "Research paper" | "Research Paper";
  status: ResearchStatus;
  title: string;
  description: string;
  published: string;
  readingTime: string;
  thesis: string;
  takeaways: string[];
  sections: string[];
  subtitle?: string;
  author?: string;
  publicationDate?: string;
  pdfUrl?: string;
  scopeNote?: string;
  references?: ResearchReference[];
  blocks?: ArticleBlock[];
  article?: {
    introduction: string[];
    sectionCopy: Record<string, string[]>;
    figure?: {
      title: string;
      caption: string;
      source: string;
      values: { label: string; value: number }[];
    };
    table?: {
      caption: string;
      headers: string[];
      rows: string[][];
    };
    footnotes?: string[];
    references?: { title: string; detail: string; href?: string }[];
  };
};

export const researchItems: ResearchItem[] = [
  {
    slug: "ai-in-investing",
    type: "Flagship Project",
    status: "Complete",
    title: "AI in Investing",
    description: "Which AI companies are actually worth owning over the next decade?",
    published: "2026",
    readingTime: aiInInvestingReadingTime,
    author: "Aryan Singh",
    publicationDate: "4th July 2026",
    thesis: "Which AI companies are actually worth owning over the next decade?",
    takeaways: [],
    sections: [],
    blocks: aiInInvestingBlocks,
    article: {
      introduction: [
        "Artificial intelligence is changing the mechanics of investment research. It can compress routine work, surface patterns across large information sets, and make a first pass at questions that once required hours of manual synthesis.",
        "Those gains matter, but they do not settle the investment decision. A research process still needs a clear view of the business, a disciplined way to test assumptions, and the judgment to recognize when a precise-looking answer rests on weak evidence.",
      ],
      sectionCopy: {
        "The changing research workflow": [
          "The practical opportunity is not to outsource thinking. It is to reduce the friction between a question and the relevant primary material. Transcripts, filings, industry data, and prior notes can be organized more quickly, leaving more time for the investor to compare claims, inspect incentives, and form a view.",
          "This changes the rhythm of good research. The first draft of an answer becomes faster; the work of verification becomes more important. A useful process therefore separates information gathering from conclusion-making rather than treating them as the same task.",
        ],
        "Where AI creates genuine leverage": [
          "AI is most useful where it extends coverage without pretending to create conviction. It can help turn an unstructured archive into a searchable working set, compare recurring disclosures over time, and identify the questions that deserve a closer read.",
          "The return on the tool depends on the quality of the inputs and the standard of review. A weak source, a vague prompt, or an unexamined summary can move through a workflow quickly while adding very little analytical value.",
        ],
        "Limits, risks, and false precision": [
          "Financial analysis has a natural vulnerability to false precision. A model can produce a clean output even when the underlying data is incomplete, the accounting treatment is misunderstood, or the causal story is uncertain. Faster calculation does not correct those problems.",
          "The appropriate response is procedural: retain links to source material, distinguish fact from interpretation, document assumptions, and require an explicit counterargument before an idea becomes a conclusion.",
        ],
        "The role of human judgment": [
          "Judgment remains concentrated in framing. Which question matters? What would disprove the thesis? Which incentives shape the behavior of management, customers, and competitors? These are not merely retrieval problems.",
          "A durable research process uses AI as a capable assistant inside a system designed for independent thought. The goal is not more output. It is a better decision record and a clearer understanding of what must be true for an investment thesis to hold.",
        ],
      },
      figure: {
        title: "Where the research process still requires judgment",
        caption: "Illustrative framework: AI can increase the speed of research tasks, while the investor remains accountable for the quality of the question, evidence, and conclusion.",
        source: "Author's framework. Values are illustrative, not empirical estimates.",
        values: [
          { label: "Information synthesis", value: 88 },
          { label: "Evidence verification", value: 56 },
          { label: "Thesis framing", value: 34 },
          { label: "Capital allocation", value: 22 },
        ],
      },
      table: {
        caption: "A practical division of responsibility in an AI-assisted workflow.",
        headers: ["Research task", "Useful contribution from AI", "Investor responsibility"],
        rows: [
          ["Primary-source review", "Locate and organize relevant disclosures", "Check context and source quality"],
          ["Financial model", "Accelerate routine analysis", "Test assumptions and economic logic"],
          ["Investment thesis", "Surface counterpoints and open questions", "Set the decision and downside case"],
        ],
      },
      footnotes: ["This article uses AI as a subject of analysis; the framework reflects the author's independent research process.", "Illustrative values are included to clarify the framework and should not be read as measured industry data."],
      references: [
        { title: "NIST AI Risk Management Framework 1.0", detail: "Authoritative framework for identifying, measuring, and managing AI risks; used to separate the paper’s AI-risk discussion from the author’s investment analysis.", href: "https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10" },
        { title: "Company Form 10-K filings", detail: "Primary financial and risk disclosures for the company case studies; the paper’s qualitative conclusions are the author’s analysis, not company guidance.", href: "https://www.sec.gov/answers/reada10k.htm" },
      ],
    },
    scopeNote: "This is an original investment-research framework and company comparison. Its workflow recommendations are the author’s analysis; financial and company-specific claims should be read alongside the underlying SEC filings rather than as an independent dataset.",
  },
  {
    slug: "competitive-moats-ai-era",
    type: "Flagship Project",
    status: "In progress",
    title: "Competitive Moats in the AI Era",
    description: "Why do some companies continue outperforming competitors for decades while others gradually disappear?",
    published: "2026",
    readingTime: competitiveMoatsReadingTime,
    thesis: "Why do some companies continue outperforming competitors for decades while others gradually disappear?",
    takeaways: [],
    sections: [],
    blocks: competitiveMoatsBlocks,
    scopeNote: "This is an unfinished synthesis of the author’s company research. The moat frameworks are original analytical tools informed by established strategy concepts; the paper does not claim to be a peer-reviewed study or a causal test of outperformance.",
    references: [
      { title: "Michael E. Porter, ‘How Competitive Forces Shape Strategy’", detail: "Foundational strategy research on industry structure and competitive forces; the paper’s moat frameworks are original extensions, not a reproduction of Porter’s model.", href: "https://hbr.org/1979/03/how-competitive-forces-shape-strategy" },
      { title: "SEC: How to Read a 10-K", detail: "Primary-source guide used to direct readers to company business, risk, and financial disclosures.", href: "https://www.sec.gov/answers/reada10k.htm" },
    ],
  },
  {
    slug: "payment-networks",
    type: "Flagship Project",
    status: "Complete",
    title: "The Evolution of Payment Networks",
    subtitle: "The Business Models Behind Visa and Mastercard's Global Dominance",
    description: "An independent analysis of how Visa and Mastercard built dominant global payment networks through network effects, scalable business models, regulation, and durable competitive advantages.",
    published: "2026",
    readingTime: paymentNetworksReadingTime,
    author: "Aryan Singh",
    pdfUrl: "/Payment-Networks.pdf",
    thesis: "An independent analysis of how Visa and Mastercard built dominant global payment networks through network effects, scalable business models, regulation, and durable competitive advantages.",
    takeaways: [],
    sections: [],
    blocks: paymentNetworksBlocks,
    scopeNote: "The paper combines established payment-system concepts with the author’s comparison of Visa, Mastercard, and American Express. It is not a current market-share dataset and does not replace the companies’ filings or regulatory disclosures.",
    references: [
      { title: "BIS/CPMI: The roles of central banks and central bank money in the evolving payment system", detail: "Institutional source for payment-system structure, safety, efficiency, and network effects.", href: "https://www.bis.org/publications/roles-central-banks-and-central-bank-money-evolving-payment-system_2.pdf" },
      { title: "Visa FY2024 Form 10-K", detail: "Primary company disclosure for Visa’s payment-network business and risks.", href: "https://www.sec.gov/Archives/edgar/data/1403161/000140316125000017/v-20241231.htm" },
      { title: "Mastercard 2024 Form 10-K", detail: "Primary company disclosure for Mastercard’s payment-network business and risks.", href: "https://www.sec.gov/Archives/edgar/data/1141391/000114139125000011/ma-20241231.htm" },
      { title: "American Express FY2024 Form 10-K", detail: "Primary disclosure for the closed-loop issuer, lender, merchant-acquirer, and network comparison.", href: "https://www.sec.gov/Archives/edgar/data/4962/000000496225000016/axp-20241231.htm" },
    ],
  },
  {
    slug: "behavioral-biases-in-investing",
    type: "Research Paper",
    status: "Complete",
    title: "Behavioral Biases in Investing",
    subtitle: "How Investor Psychology Influences Stock Market Decision-Making",
    description: "How investor psychology influences stock market decision-making.",
    published: "2026",
    readingTime: behavioralBiasesReadingTime,
    author: "Aryan Singh",
    thesis: "To what extent do behavioral biases influence investment decisions and stock market outcomes compared to fundamental analysis?",
    takeaways: [],
    sections: [],
    blocks: behavioralBiasesBlocks,
    scopeNote: "This paper is an educational synthesis of behavioral-finance concepts and investing examples. The bias descriptions are not presented as a new empirical study, and the practical recommendations are the author’s interpretation.",
    references: [
      { title: "Kahneman and Tversky, ‘Prospect Theory: An Analysis of Decision under Risk’", detail: "Foundational research on decision-making under risk, including the distinction between gains and losses.", href: "https://doi.org/10.2307/1914185" },
      { title: "SEC Investor Bulletin: How to Read a 10-K", detail: "Primary-source reading guidance used to distinguish behavioral interpretation from company-reported evidence.", href: "https://www.sec.gov/investor/pubs/reada10k.pdf" },
    ],
  },
  {
    slug: "how-network-effects-create-billion-dollar-companies",
    type: "Research Paper",
    status: "In progress",
    title: "How Network Effects Create Billion-Dollar Companies",
    description: "A qualitative study of how network effects reinforce competitive advantage across six company case studies—and why participation alone is not enough.",
    published: "Draft — date pending",
    readingTime: networkEffectsReadingTime,
    author: "Aryan Singh",
    thesis: "To what extent do network effects create sustainable competitive advantages and superior long-term shareholder returns in modern businesses?",
    takeaways: [],
    sections: [],
    blocks: networkEffectsBlocks,
    scopeNote: "This paper is an unfinished qualitative study. The six case studies and the network-effects framework are the author’s synthesis; no causal estimate is made that network effects alone create superior shareholder returns.",
    references: [
      { title: "Katz and Shapiro, ‘Network Externalities, Competition, and Compatibility’", detail: "Foundational economic treatment of network externalities, competition, and compatibility.", href: "https://doi.org/10.2307/1912667" },
      { title: "BIS: The roles of central banks and central bank money in the evolving payment system", detail: "Institutional source for the claim that payment systems can exhibit network effects; not a source for the paper’s company conclusions.", href: "https://www.bis.org/publications/roles-central-banks-and-central-bank-money-evolving-payment-system_2.pdf" },
    ],
  },
];

export function getResearchItem(slug: string) {
  return researchItems.find((item) => item.slug === slug);
}
