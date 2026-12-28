import { useState } from "react";
import { Link } from "react-router-dom";
import { ResponsiveContainer, BarChart, Bar, LineChart, Line, Tooltip, XAxis, YAxis, Legend, CartesianGrid } from "recharts";
import { useLanguage } from "../context/LanguageContext";
import source from "../data/marketing.json";

function Plot({data,series,title,line=false,precision=0}) {
  const Chart = line ? LineChart : BarChart;
  const Mark = line ? Line : Bar;
  const {language} = useLanguage();
  const format = value => value.toLocaleString(language==="es"?"es-AR":"en-US",{maximumFractionDigits:precision});
  return <figure className="min-w-0 p-4 md:p-6 rounded-xl bg-surface-low border border-outline-variant">
    <figcaption className="font-bold text-primary mb-4">{title}</figcaption>
    <ResponsiveContainer width="100%" height={275}>
      <Chart data={data} margin={{top:8,right:12,left:0,bottom:0}}>
        <CartesianGrid stroke="var(--outline-variant)" vertical={false} strokeDasharray="3 4"/>
        <XAxis dataKey="label" stroke="var(--on-surface-variant)" fontSize={12} tickLine={false}/>
        <YAxis width={45} tickFormatter={v=>v>=1000?v/1000+"k":format(v)} stroke="var(--on-surface-variant)" fontSize={11} domain={line?["auto","auto"]:[0,"auto"]}/>
        <Tooltip formatter={format} contentStyle={{background:"var(--background)",borderRadius:10}} cursor={{fill:"#8881"}}/>
        <Legend wrapperStyle={{fontSize:13}}/>
        {series.map(([key,name],i)=><Mark key={key} dataKey={key} name={name} fill={i?"#ce733c":"#178b82"} stroke={i?"#ce733c":"#178b82"} strokeWidth={line?3:1} radius={line?undefined:[4,4,0,0]} isAnimationActive={false}/>)}
      </Chart>
    </ResponsiveContainer>
  </figure>;
}

export default function Marketing(){
  const {language,t}=useLanguage();
  const es=language==="es";
  const txt=(a,b)=>es?a:b;
  const [page,setPage]=useState(1);
  const [device,setDevice]=useState("Total");
  const monthly=source[device].map((row,i)=>({...row,label:txt(["Jul","Ago","Sep","Oct","Nov"],["Jul","Aug","Sep","Oct","Nov"])[i],
    roas:row.revenue/row.spend}));
  const stages=["Early","Mid","Late"].map((name,index)=>{
    const point={label:txt(["Inicial","Media","Avanzada"][index],name)};
    source.creative.filter(r=>r.journey_stage===name).forEach(r=>{
      point[r.ad_format]=r.conversions*1000/r.impressions;
      point[r.ad_format+"Rate"]=100*r.conversions/r.clicks;
    });
    return point;
  });
  const delta=100*(monthly[4].roas/monthly[3].roas-1);
  const heading="font-headline italic text-3xl md:text-4xl text-primary";
  const grid="grid md:grid-cols-2 gap-5 my-5";
  const action="inline-block rounded-lg border border-outline-variant bg-surface-low px-4 py-3 text-sm font-semibold text-primary hover:underline";
  return <article className="max-w-6xl mx-auto px-5 py-10 leading-relaxed">
    <Link to="/proyectos" className="section-label">← {t("nav_projects")}</Link>
    <header className="my-7 max-w-4xl">
      <p className="section-label mb-3">Marketing Analytics · Power BI</p>
      <h1 className="font-headline italic text-4xl md:text-6xl text-primary">{t("paid_title")}</h1>
      <p className="mt-5 max-w-3xl text-lg">{txt(
        "De octubre a noviembre de 2021, los ingresos de búsqueda paga se triplicaron y el retorno cayó un 11,1 %. Revisé 39 grupos de anuncios para entender cuánto pesó el aumento del costo por clic.",
        "Paid search revenue more than tripled from October to November 2021, yet return on ad spend fell 11.1%. I looked at 39 ad groups to measure the role of rising click costs."
      )}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <a className="bg-primary-container text-white rounded-lg px-4 py-3 text-sm font-semibold" href="https://github.com/oyar23/marketing-performance-intelligence" target="_blank" rel="noreferrer">{txt("Ver proyecto en GitHub","View project on GitHub")} ↗</a>
        <a href="/marketing/Marketing.pbix" download className={action}>{txt("Descargar Power BI","Download Power BI")} ↓</a>
        <a className={action} href="#method">{txt("Método y notebooks","Method & notebooks")} ↓</a>
      </div>
    </header>
    <figure className="mb-12">
      <figcaption className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div className="flex gap-4" role="group" aria-label={txt("Página del informe","Report page")}>
          {[txt("Inversión y retorno","Spend and return"),txt("Formatos y etapas","Formats and stages")].map((label,i)=>
            <button key={label} aria-pressed={page===i+1} onClick={()=>setPage(i+1)}
              className={"text-sm py-2 border-b-2 "+(page===i+1?"font-bold text-primary border-primary":"border-transparent text-on-surface-variant")}>{label}</button>)}
        </div>
        <a className="text-sm underline underline-offset-4" href={"/marketing/powerbi-"+page+".png"} target="_blank" rel="noreferrer">{txt("Ampliar captura","Full size")} ↗</a>
      </figcaption>
      <a href={"/marketing/powerbi-"+page+".png"} target="_blank" rel="noreferrer">
        <img className="w-full border border-outline-variant rounded-lg" src={"/marketing/powerbi-"+page+".png"}
          alt={page===1?txt("Power BI con inversión mensual y ROAS por dispositivo","Power BI monthly spend and ROAS by device"):txt("Power BI con conversiones por formato y etapa","Power BI conversions by format and stage")}/>
      </a>
    </figure>
    <h2 className={heading}>{txt("01 / Búsqueda paga","01 / Paid search")}</h2>
    <div className="flex flex-wrap gap-3 items-center mt-5">
      {["Total","Mobile","Desktop"].map((d,i)=><button key={d} aria-pressed={device===d} onClick={()=>setDevice(d)} className={device===d?"rounded-lg bg-primary-container text-white px-4 py-3 text-sm":action}>{txt(["Total","Móvil","Escritorio"][i],d)}</button>)}
      <strong aria-live="polite">ROAS · Oct → Nov {delta.toFixed(1).replace(".",es?",":".")}%</strong>
    </div>
    <div className={grid}>
      <Plot data={monthly} title={txt("Inversión e ingreso mensual","Monthly spend and revenue")} series={[["spend",txt("Inversión","Spend")],["revenue",txt("Ingreso","Revenue")]]}/>
      <Plot data={monthly} title={txt("Retorno por unidad invertida","Return per unit spent")} series={[["roas","ROAS"]]} line precision={3}/>
    </div>
    <p>{txt("En el total, el ROAS pasó de 1,013 a 0,901. El aumento del costo por clic representó el 80,1 % de esa caída. El grupo móvil [shop coupon] aportó −0,0593 puntos. Revisaría sus pujas y términos de búsqueda antes de reasignar presupuesto.","Overall ROAS fell from 1.013 to 0.901. Higher click costs accounted for 80.1% of this decline. Mobile [shop coupon] contributed −0.0593 points. I would check bids and search terms before moving budget.")}</p>
    <section id="creative" className="scroll-mt-24 my-12">
      <h2 className={heading}>{txt("02 / ¿Qué formato conviene probar?","02 / Which format should we test?")}</h2>
      <p className="mt-4">{txt("Estudio independiente de e-commerce con 120.000 impresiones, 2.935 clics y 201 conversiones. Native lideró en promedio, pero el orden cambió en la etapa avanzada.","A separate e-commerce study covered 120,000 impressions, 2,935 clicks and 201 conversions. Native led overall, but the ranking reversed at the late stage.")}</p>
      <div className={grid}>
        <Plot data={stages} title={txt("Conversiones por mil impresiones","Conversions per 1,000 impressions")} series={[["Native","Native"],["Catalogue","Catalogue"]]} precision={2}/>
        <Plot data={stages} title={txt("Conversión después del clic (%)","Post-click conversion (%)")} series={[["NativeRate","Native"],["CatalogueRate","Catalogue"]]} precision={2}/>
      </div>
      <p>{txt("En la etapa avanzada, Catalogue registró 3,87 conversiones por mil frente a 1,69 de Native. Propuse una prueba A/B por usuario. Las etapas son inferidas y faltan costos para evaluar rentabilidad.","In the late stage Catalogue recorded 3.87 conversions per thousand versus 1.69 for Native. I proposed a randomized test by user. Stages are inferred and cost data is missing.")}</p>
    </section>
    <section id="method" className="scroll-mt-24">
      <h2 className={heading}>{txt("Método y archivos","Method & files")}</h2>
      <p className="my-4 font-mono text-sm">CSV → Python / DuckDB → SQL → Jupyter → Power BI / DAX</p>
      <p>{txt("Detecté 28 discrepancias en el CPC y lo recalculé con gasto y clics. Las tasas se calculan sobre totales. Los dos estudios se procesaron por separado.","I found 28 CPC discrepancies and recalculated cost per click using spend and clicks. Rates use aggregate totals. The two studies were processed separately.")}</p>
      <div className={grid}>{["paid","creative"].map((id,i)=><div key={id}>
        <a href={"/marketing/"+id+".png"} target="_blank" rel="noreferrer"><img loading="lazy" className="rounded-lg w-full mb-3" src={"/marketing/"+id+".png"} alt={i?txt("Intervalos por formato","Intervals by format"):txt("Descomposición del ROAS","ROAS decomposition")}/></a>
        <a className={action} download href={"/marketing/"+(i?"02_creative_performance":"01_paid_media")+".ipynb"}>Notebook 0{i+1} · {i?"Creative":"Paid Media"} ↓</a>
      </div>)}</div>
      <p className="text-sm">{txt("Fuentes","Sources")} · <a className="underline" href="https://www.kaggle.com/datasets/marceaxl82/shopping-mall-paid-search-campaign-dataset">Shopping Mall Paid Search Campaign (CC0)</a> · <a className="underline" href="https://doi.org/10.17632/yprfjybw88.1">Performance of Native and Catalogue Advertising</a>, Semerádová &amp; Weinlich (2026), <a className="underline" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · {txt("Datos agregados y gráficos propios.","Aggregated data and original charts.")}</p>
    </section>
  </article>;
}
