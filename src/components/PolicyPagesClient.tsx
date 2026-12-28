"use client";

import React from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";

export function ShippingPolicyClient() {
  const { locale } = useStore();
  const isZh = locale === "zh";

  return (
    <article className="bg-[#F8F5F0] py-16 sm:py-24">
      <div className="max-w-3xl mx-auto px-6 sm:px-10">
        <div className="pb-8 mb-10 border-b border-[#E6DFD5] space-y-3">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#B87333]">
            {isZh ? "客户服务 · 合规政策 01" : "CLIENT CARE · COMPLIANCE LEDGER 01"}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-light text-[#1E1815]">
            {isZh ? "预售排产与 DDP 包税配送政策" : "Pre-Order & DDP Shipping Policy"}
          </h1>
          <p className="font-mono text-[11px] text-[#6A5F56]">
            {isZh
              ? "生效日期：2026 年 12 月 · 适用于全部全球 DTC 订单（HS 6403）"
              : "EFFECTIVE: DECEMBER 2026 · APPLIES TO ALL GLOBAL DTC ORDERS (HS 6403)"}
          </p>
        </div>

        <div className="bg-[#FFFFFF] border border-[#E6DFD5] p-8 sm:p-12 space-y-8 text-sm leading-[1.85] text-[#1E1815]/85">
          <section className="space-y-2.5">
            <h2 className="font-serif text-2xl text-[#1E1815]">
              {isZh ? "1. 小批量先单后产排产周期" : "1. Small-Batch Made-to-Order Production Window"}
            </h2>
            <p>
              {isZh
                ? "为杜绝传统真皮鞋业的库存积压浪费，Founding Batch #01 创始批次在广东东莞厚街合作匠人工坊按编号小批裁断、拉帮与 360° 车线制作。每笔预售订单均设有透明的 15–18 个自然日工坊制作与 AQL 1.5 质检周期。"
                : "To eliminate excess inventory waste in leather footwear, Founding Batch #01 silhouettes are cut, lasted, and 360°-sidewall stitched in small numbered batches at our partner artisanal workshop in Houjie, Dongguan. Every pre-order reservation carries a transparent production & quality-control window of 15–18 calendar days prior to dispatch."}
            </p>
            <p className="text-xs font-mono text-[#6A5F56]">
              {isZh
                ? "微瑕养色特卖专区（/archive）商品存放于美/英/澳/欧本地质检仓，下单后 3–5 个工作日现货发出。"
                : "Studio Pre-Patina Archive pairs (/archive) are held in local inspection hubs and ship immediately within 3–5 business days."}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-[#1E1815]">
              {isZh ? "2. 全球完税交货（DDP）区域覆盖明细" : "2. Delivered Duty Paid (DDP) Regional Coverage"}
            </h2>
            <p>
              {isZh
                ? "前台根据您所在国家展示的价格均为税费透明价，签收包裹时绝不会产生隐藏快递清关罚单："
                : "Every price displayed in your selected market is tax and customs duty transparent. You will never be asked to pay unexpected courier brokerage invoices at delivery:"}
            </p>
            <div className="overflow-x-auto border border-[#E6DFD5]">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-[#F8F5F0] border-b border-[#E6DFD5] font-mono text-[10px] uppercase tracking-[0.12em] text-[#6A5F56]">
                    <th className="py-3 px-4">{isZh ? "国家 / 地区" : "Market"}</th>
                    <th className="py-3 px-4">{isZh ? "关税与税费处理方式" : "Customs & Tax Treatment"}</th>
                    <th className="py-3 px-4">{isZh ? "发出后运输时效" : "Transit After Dispatch"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6DFD5]">
                  <tr>
                    <td className="py-3 px-4 font-mono text-[#1E1815]">{isZh ? "美国 (USD)" : "United States (USD)"}</td>
                    <td className="py-3 px-4">{isZh ? "免费 DDP 双清包税专线 · 含全部美国 301 与常规关税。" : "Free DDP Express · All US Section 301 & MFN duties prepaid."}</td>
                    <td className="py-3 px-4 font-mono">{isZh ? "8–12 个工作日" : "8–12 Business Days"}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-mono text-[#1E1815]">{isZh ? "英国 (GBP)" : "United Kingdom (GBP)"}</td>
                    <td className="py-3 px-4">{isZh ? "精准锁定 £134（低于 £135 关税线免征 17% 关税 · 已含 20% VAT）。" : "Pinned at £134 (below £135 UK duty threshold · 0% customs duty, 20% VAT included)."}</td>
                    <td className="py-3 px-4 font-mono">{isZh ? "6–9 个工作日" : "6–9 Business Days"}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-mono text-[#1E1815]">{isZh ? "澳大利亚 (AUD)" : "Australia (AUD)"}</td>
                    <td className="py-3 px-4">{isZh ? "AUD $1,000 免税门槛内 0% 进口关税 · 澳洲直飞专线。" : "0% import duty under AUD $1,000 threshold · Direct Express."}</td>
                    <td className="py-3 px-4 font-mono">{isZh ? "5–8 个工作日" : "5–8 Business Days"}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-mono text-[#1E1815]">{isZh ? "欧盟 (EUR)" : "European Union (EUR)"}</td>
                    <td className="py-3 px-4">{isZh ? "欧盟进口增值税（VAT）与清关处理费全额 DDP 预付。" : "DDP Import VAT & EU handling charges fully prepaid."}</td>
                    <td className="py-3 px-4 font-mono">{isZh ? "8–12 个工作日" : "8–12 Business Days"}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-serif text-2xl text-[#1E1815]">
              {isZh ? "3. 排产节点播报与取消规则" : "3. Order Tracking & Batch Updates"}
            </h2>
            <p>
              {isZh
                ? "我们将在原皮裁断、拉帮质检通过与国际快递交接三个节点自动发送邮件与运单号（覆盖 USPS / Royal Mail / Australia Post / DHL）。下单后 48 小时内未开始裁皮前可随时申请 100% 无条件全额退款。"
                : "Customers receive automated email milestones at Hide Cutting, Lasting & QC Approval, and Air Express Handover (complete with end-to-end USPS, Royal Mail, Australia Post, or DHL/DPD tracking). Pre-order reservations may be cancelled for a 100% refund within 48 hours of purchase before hide cutting begins."}
            </p>
          </section>

          <section className="pt-6 border-t border-[#E6DFD5] flex flex-wrap items-center justify-between gap-4 font-mono text-[11px]">
            <span className="text-[#6A5F56]">
              {isZh ? "客服邮箱：atelier@numestudio.com" : "Support: atelier@numestudio.com"}
            </span>
            <div className="flex gap-5">
              <Link href="/policies/returns" className="text-[#B87333] hover:text-[#1E1815]">
                {isZh ? "退换货政策 →" : "Returns & Exchanges →"}
              </Link>
              <Link href="/policies/privacy" className="text-[#6A5F56] hover:text-[#1E1815]">
                {isZh ? "隐私保护政策 →" : "Privacy Policy →"}
              </Link>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}

export function ReturnsPolicyClient() {
  const { locale } = useStore();
  const isZh = locale === "zh";

  return (
    <article className="bg-[#F8F5F0] py-16 sm:py-24">
      <div className="max-w-3xl mx-auto px-6 sm:px-10">
        <div className="pb-8 mb-10 border-b border-[#E6DFD5] space-y-3">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#B87333]">
            {isZh ? "客户服务 · 合规政策 02" : "CLIENT CARE · COMPLIANCE LEDGER 02"}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-light text-[#1E1815]">
            {isZh ? "14 天退货与免费换尺码政策" : "Returns & Exchanges Policy"}
          </h1>
          <p className="font-mono text-[11px] text-[#6A5F56]">
            {isZh
              ? "14 天未穿退货窗口 · 首单免费换尺码 · 本地海外退件中心"
              : "14-DAY UNWORN RETURN WINDOW · FREE SIZE EXCHANGES · LOCAL HUBS"}
          </p>
        </div>

        <div className="bg-[#FFFFFF] border border-[#E6DFD5] p-8 sm:p-12 space-y-8 text-sm leading-[1.85] text-[#1E1815]/85">
          <section className="space-y-2.5">
            <h2 className="font-serif text-2xl text-[#1E1815]">
              {isZh ? "1. 14 天未穿退换标准（室内地毯试穿规范）" : "1. 14-Day Unworn Eligibility (Indoor Carpet Standard)"}
            </h2>
            <p>
              {isZh
                ? "我们自物流妥投之日起提供 14 个自然日的退货与换码服务。由于天然未涂饰植鞣牛皮弯折记忆极为灵敏，确认合脚前请务必站在洁净室内地毯上试穿，切勿下蹲深折鞋头或室外行走。"
                : "We accept returns and size exchanges within 14 calendar days of documented carrier delivery. Because undyed vegetable-tanned leather forms permanent flex creases quickly, please inspect fit while standing on a clean indoor carpet without kneeling, crouching, or walking outdoors."}
            </p>
            <p>
              {isZh
                ? "退回商品须保持生胶鞋底洁净无磨损，并连同抽屉硬盒、棉麻防尘袋、备用打蜡鞋带与未开封蜂蜡小样一并寄回。"
                : "Returned footwear must include the original rigid drawer box, cotton dust bag, spare waxed laces, and unopened beeswax balm sample, with completely clean crepe outsoles."}
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-serif text-2xl text-[#1E1815]">
              {isZh ? "2. 首单免费换尺码与店铺储值金" : "2. Free Size Exchanges & Store Credit"}
            </h2>
            <p>
              {isZh
                ? "如尺码偏松或偏紧，您的首次更换其他欧码或转为 NUME 店铺储值金完全免费——包含寄往本地退件中心的预付面单以及新尺码的 DDP 包税补发运费。"
                : "Need a roomier or snugger EU size? Your first size exchange or switch to NUME Store Credit is 100% free—including the prepaid return label to our regional hub and DDP dispatch of your replacement size."}
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-serif text-2xl text-[#1E1815]">
              {isZh ? "3. 现金退款与本地海外退件中心" : "3. Standard Cash Refunds & Local Return Hubs"}
            </h2>
            <p>
              {isZh
                ? "您无需高价跨境寄回中国，所有获批退件均由当地合作质检中心接收处理："
                : "You never need to ship returns internationally back to Asia. All approved returns route to our regional inspection hubs:"}
            </p>
            <ul className="list-disc pl-5 space-y-1 text-xs font-mono text-[#6A5F56]">
              <li>{isZh ? "美国：洛杉矶质检中心（纯退款面单费：$10 USD）" : "United States: Los Angeles, CA Hub (Return label fee: $10 USD)"}</li>
              <li>{isZh ? "英国：伦敦 / 英格兰中部中心（纯退款面单费：£8 GBP）" : "United Kingdom: London / Midlands Hub (Return label fee: £8 GBP)"}</li>
              <li>{isZh ? "澳大利亚：墨尔本质检中心（纯退款面单费：A$14 AUD）" : "Australia: Melbourne, VIC Hub (Return label fee: A$14 AUD)"}</li>
              <li>{isZh ? "欧盟：鹿特丹质检中心（纯退款面单费：€10 EUR）" : "European Union: Rotterdam, NL Hub (Return label fee: €10 EUR)"}</li>
            </ul>
            <p>
              {isZh
                ? "退件抵达本地中心并在 3 个工作日内完成质检后，退款将原路返回您的 Stripe、Apple Pay 或 Klarna 账户。"
                : "Once inspected (within 3 business days of hub arrival), refunds are issued immediately to your original Stripe, Apple Pay, or Klarna payment method."}
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-serif text-2xl text-[#1E1815]">
              {isZh ? "4. 微瑕养色特卖专区（$95 售出不退换）" : "4. Studio Pre-Patina Archive ($95 Final Sale)"}
            </h2>
            <p>
              {isZh ? (
                <>
                  凡购自{" "}
                  <Link href="/archive" className="text-[#B87333] underline">
                    Studio Pre-Patina Archive 微瑕特卖专区
                  </Link>{" "}
                  的一对一实拍样鞋均已透明公示微折痕状态并执行深度回收价，除运输损毁或明显制造缺陷外一律售出不退不换。
                </>
              ) : (
                <>
                  Pairs purchased from the{" "}
                  <Link href="/archive" className="text-[#B87333] underline">
                    Studio Pre-Patina Archive
                  </Link>{" "}
                  are transparently photographed one-of-one studio samples sold at
                  deep recovery pricing and are strictly Final Sale (non-returnable &
                  non-exchangeable), except in the rare case of transit damage or
                  manufacturing defect.
                </>
              )}
            </p>
          </section>

          <section className="pt-6 border-t border-[#E6DFD5] flex flex-wrap items-center justify-between gap-4 font-mono text-[11px]">
            <span className="text-[#6A5F56]">
              {isZh ? "退换申请邮箱：atelier@numestudio.com" : "Initiate a return: atelier@numestudio.com"}
            </span>
            <div className="flex gap-5">
              <Link href="/policies/shipping" className="text-[#6A5F56] hover:text-[#1E1815]">
                {isZh ? "← 预售与 DDP 配送" : "← Pre-Order & DDP Shipping"}
              </Link>
              <Link href="/policies/privacy" className="text-[#B87333] hover:text-[#1E1815]">
                {isZh ? "隐私保护政策 →" : "Privacy Policy →"}
              </Link>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}

export function PrivacyPolicyClient() {
  const { locale } = useStore();
  const isZh = locale === "zh";

  return (
    <article className="bg-[#F8F5F0] py-16 sm:py-24">
      <div className="max-w-3xl mx-auto px-6 sm:px-10">
        <div className="pb-8 mb-10 border-b border-[#E6DFD5] space-y-3">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#B87333]">
            {isZh ? "法律与数据合规 · 合规政策 03" : "LEGAL & DATA GOVERNANCE · COMPLIANCE LEDGER 03"}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-light text-[#1E1815]">
            {isZh ? "隐私保护政策（GDPR / CCPA 合规）" : "Privacy Policy (GDPR / CCPA)"}
          </h1>
          <p className="font-mono text-[11px] text-[#6A5F56]">
            {isZh
              ? "最近更新：2026 年 12 月 · 数据控制方：NUME STUDIO LTD."
              : "LAST UPDATED: DECEMBER 2026 · DATA CONTROLLER: NUME STUDIO LTD."}
          </p>
        </div>

        <div className="bg-[#FFFFFF] border border-[#E6DFD5] p-8 sm:p-12 space-y-8 text-sm leading-[1.85] text-[#1E1815]/85">
          <section className="space-y-2.5">
            <h2 className="font-serif text-2xl text-[#1E1815]">
              {isZh ? "1. 数据收集范围与最小必要原则" : "1. Information We Collect & Purpose"}
            </h2>
            <p>
              {isZh
                ? "NUME STUDIO Ltd. 仅收集完成鞋履排产、DDP 清关与包裹派送所必需的个人资料：收件人姓名、收货与账单地址、电子邮箱、物流通知电话以及所选欧码/美码信息。我们绝不向任何第三方数据经纪商出售客户个人资料，亦绝不进行未经授权的 C 端垃圾邮件群发。"
                : "NUME STUDIO Ltd. collects only the personal data strictly necessary to craft, clear customs (DDP), and deliver your footwear orders: full name, shipping and billing address, email, phone number for carrier delivery updates, and selected EU/US footwear sizing. We never sell customer personal information to data brokers, nor do we run unsolicited consumer email harvesting."}
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-serif text-2xl text-[#1E1815]">
              {isZh ? "2. 支付安全与 Stripe PCI-DSS Level 1 认证" : "2. Payment Security (Stripe PCI-DSS Level 1)"}
            </h2>
            <p>
              {isZh
                ? "所有信用卡、Apple Pay、Shop Pay 与 Klarna 支付交易均由 Stripe, Inc.（PCI-DSS 一级认证支付服务商）直接加密令牌化处理。NUME STUDIO 服务器绝不接触、记录或存储任何原始银行卡号或安全码。"
                : "All card, Apple Pay, Shop Pay, and Klarna transactions are tokenized and processed directly by Stripe, Inc. (PCI-DSS Service Provider Level 1). NUME STUDIO servers never see, log, or store raw credit card numbers or CVV security codes."}
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-serif text-2xl text-[#1E1815]">
              {isZh ? "3. 欧盟与英国 GDPR 数据主体权利" : "3. EU & UK GDPR Data Subject Rights"}
            </h2>
            <p>
              {isZh
                ? "依据欧盟与英国 GDPR 第 15–21 条，您依法享有查阅、更正、导出、限制处理或要求彻底删除个人数据的权利，并可随时撤回邮件订阅授权。跨境数据传输严格遵循欧盟标准合同条款（SCCs）。"
                : "Residents of the European Economic Area (EEA) and United Kingdom hold the right to access, rectify, port, restrict, or erase personal data held by NUME STUDIO (Articles 15–21 GDPR), and to withdraw marketing consent at any time without affecting lawful prior processing. Data transfers outside the EEA/UK rely on EU Standard Contractual Clauses (SCCs)."}
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-serif text-2xl text-[#1E1815]">
              {isZh ? "4. 美国加州 CCPA / CPRA 消费者隐私权利" : "4. California Consumer Privacy Act (CCPA / CPRA)"}
            </h2>
            <p>
              {isZh
                ? "加州居民有权查询过去 12 个月收集的个人数据类别、申请删除个人记录并享有反歧视保障。未经您明确同意，我们绝不“出售”或“共享”您的个人信息用于跨站行为广告追踪。"
                : "California residents may request disclosure of categories of personal data collected over the past 12 months, request deletion of personal data, and exercise non-discrimination protections. We do not “sell” or “share” personal information for cross-context behavioral advertising without explicit opt-in consent."}
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-serif text-2xl text-[#1E1815]">
              {isZh ? "5. Cookie 与本地偏好存储" : "5. Cookies & Local Preferences"}
            </h2>
            <p>
              {isZh
                ? "本站仅使用轻量级浏览器本地存储（Local Storage）保存您选择的显示语言（中文/EN）、多市场关税路由（US/UK/AU/EU）及购物袋商品，您随时可通过浏览器设置清除。"
                : "We use lightweight browser local storage exclusively to persist your chosen language, Geo-Pricing market (US / UK / AU / EU), and active Atelier Bag contents. You may clear these at any time via browser settings."}
            </p>
          </section>

          <section className="pt-6 border-t border-[#E6DFD5] flex flex-wrap items-center justify-between gap-4 font-mono text-[11px]">
            <span className="text-[#6A5F56]">
              {isZh ? "数据保护官邮箱：privacy@numestudio.com" : "Data Protection Officer: privacy@numestudio.com"}
            </span>
            <div className="flex gap-5">
              <Link href="/policies/shipping" className="text-[#6A5F56] hover:text-[#1E1815]">
                {isZh ? "← 配送政策" : "← Shipping Policy"}
              </Link>
              <Link href="/policies/returns" className="text-[#B87333] hover:text-[#1E1815]">
                {isZh ? "退换货政策 →" : "Returns Policy →"}
              </Link>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
