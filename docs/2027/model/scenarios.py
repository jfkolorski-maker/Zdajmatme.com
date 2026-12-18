# Scenariusze budżetowe ZdajMatme – styczeń 2027 (Search). Uruchom: python3 docs/2027/model/scenarios.py
# Wszystkie wartości V to ZAŁOŻENIA – podmień po danych od właściciela (FINANCIAL_MODEL.md §6).
# Model: diminishing returns on click supply in January (Search only)
V = {
 'konserwatywny': dict(cpc=2.6, cap=4500, cr=0.03, l2p=0.20, lessons=3, months=2.5),
 'bazowy':        dict(cpc=2.0, cap=6500, cr=0.05, l2p=0.30, lessons=4, months=4.0),
 'optymistyczny': dict(cpc=1.7, cap=9000, cr=0.08, l2p=0.40, lessons=5, months=5.0),
}
PRICE=113.75; TUTOR=57.5; OVH=0.10  # avg price (75% 110 / 25% 125), avg tutor cost (55/65), overhead share of revenue
def clicks_for(budget, cpc, cap):
    # tiers: first 30% of cap at cpc, next 30% at 1.6x, last 40% at 2.6x; beyond cap: no more clicks
    tiers=[(0.30*cap,cpc),(0.30*cap,cpc*1.6),(0.40*cap,cpc*2.6)]
    clicks=0; spent=0
    for n,c in tiers:
        can=n*c
        if budget-spent>=can: clicks+=n; spent+=can
        else: clicks+=(budget-spent)/c; spent=budget; break
    return clicks, spent
rows=[]
for name,v in V.items():
    for B in [5000,10000,20000,30000,50000,75000,100000]:
        cl,sp=clicks_for(B,v['cpc'],v['cap'])
        leads=cl*v['cr']; pay=leads*v['l2p']
        rev_m=pay*v['lessons']*PRICE
        margin_m=pay*v['lessons']*(PRICE-TUTOR) - rev_m*OVH
        ltv_margin=v['lessons']*v['months']*(PRICE-TUTOR-PRICE*OVH)
        cac=sp/pay if pay else 0
        hours_w=pay*v['lessons']/4.33
        rows.append((name,B,round(sp),round(cl),round(sp/cl,2) if cl else 0,round(leads),round(sp/leads) if leads else 0,round(pay),round(cac),round(ltv_margin),round(ltv_margin/cac,1) if cac else 0,round(rev_m),round(pay*ltv_margin-sp),round(hours_w),round(hours_w/10)))
pass
print('wariant|budżet|wydane|klik|śr.CPC|leady|CPL|płacący|CAC|LTV marży|LTV:CAC|przychód m-c1|wynik kohorty|h/tydz|kor.(10h)')
for r in rows: print('|'.join(map(str,r)))
# budget needed for 300
for name,v in V.items():
    need_leads=300/v['l2p']; need_clicks=need_leads/v['cr']
    print(name,'need clicks',round(need_clicks),'cap',v['cap'],'feasible' if need_clicks<=v['cap'] else 'NIEOSIĄGALNE w Search')
