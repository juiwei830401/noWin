// 《癢流:黑熊的台北之夏》寓言式虛構作品,角色皆為虛構。
// External Functions:數值全部由 JavaScript 核心處理(js/game.js)。
EXTERNAL act(id)
EXTERNAL pick_event()
EXTERNAL apply_event(id)
EXTERNAL event_choice(id)
EXTERNAL status()
EXTERNAL finalize()
EXTERNAL was_ahead()

CONST TOTAL_WEEKS = 6
VAR week = 1
VAR msg = ""
VAR ev = ""
VAR tier = 0
VAR ahead = 0

-> intro

// 備援函式:只在 Inky 單獨預覽時使用,不會改變任何數值。

=== function act(id) ===
~ return "(Inky 預覽:數值由 JavaScript 產生)"
=== function pick_event() ===
~ return "debate"
=== function apply_event(id) ===
~ return "(Inky 預覽:數值由 JavaScript 產生)"
=== function event_choice(id) ===
~ return "(Inky 預覽:數值由 JavaScript 產生)"
=== function status() ===
~ return "【Inky 預覽】"
=== function finalize() ===
~ return 1
=== function was_ahead() ===
~ return 0

=== intro ===
這個夏天,台北城裡來了一隻黑熊。
牠不是來釣鮭魚的,牠是來競選市長的。
牠身後跟著一股奇怪的暖流,走到哪裡,哪裡的人就渾身發癢,想轉發、想站台、想開口說話。
大家管這股暖流叫「癢流」。
被癢流碰到的人,不管住在台北、高雄還是花蓮,都會變成一滴「水滴」。
水滴遍布全國,但只有台北的選民,能決定誰坐上市長的位子。
擋在黑熊面前的,是穩坐市長寶座的老對手蔣不聽。
這是兩隻動物的對決,兩邊的民調加起來,永遠是 100%。
好消息是,競選一開始,黑熊的民調暫時領先。
{status()}
* [出發,開始六週的競選] -> week_menu

=== week_menu ===
{ week > TOTAL_WEEKS: -> election_night }
〔第 {week} 週 / 共 {TOTAL_WEEKS} 週〕{status()}
本週黑熊要做什麼?
* [騎鐵馬環島]
    黑熊騎著小折環島,沿路的店員、民宿老闆、路邊的阿嬤,全都癢癢地跟著揮手。
    ~ msg = act("tour")
    {msg}
    -> after_action
* [在台北街頭掃街]
    從文山到內湖,黑熊握了幾千隻手,熊掌都磨出了繭。
    ~ msg = act("sweep")
    {msg}
    -> after_action
* [上電視專訪]
    攝影棚的燈光很熱,黑熊的毛都快被燈光烤焦了。
    ~ msg = act("debate")
    {msg}
    -> after_action
* [去市場吃滷肉飯]
    老闆多送了一顆滷蛋:「熊先生,加油!」
    ~ msg = act("market")
    {msg}
    -> after_action
* [深夜直播,和網友聊天]
    凌晨兩點,三十萬人同時在線,留言刷得比瀑布還快。
    ~ msg = act("live")
    {msg}
    -> after_action
* [走訪偏鄉小學]
    黑熊蹲在操場跟孩子們玩老鷹捉小雞,後面站了一排笑嘻嘻的家長。
    ~ msg = act("rural")
    {msg}
    -> after_action
* [召開政見發表會]
    黑熊一條一條講政見,台下的台北市民認真地做筆記。
    ~ msg = act("policy")
    {msg}
    -> after_action
* [舉辦水滴見面會]
    各地的水滴帶著手作的小旗子來了,有人從南部搭了四個小時的車。
    ~ msg = act("meetup")
    {msg}
    -> after_action
* [青鳥出巢]
    黑熊陣營的青鳥志工傾巢而出,成群飛進各大討論區,到處都是藍色的留言。
    ~ msg = act("bluebird")
    {msg}
    -> after_action
* [水滴洗版]
    黑熊陣營讓水滴一滴一滴灌進社群平台,整個首頁瞬間被藍色水花淹沒。
    ~ msg = act("droplet")
    {msg}
    -> after_action

=== after_action ===
{ week < TOTAL_WEEKS: -> random_event }
-> screw_event

// ---------- 每週固定一次隨機事件(由 JavaScript 抽籤) ----------
=== random_event ===
~ ev = pick_event()
{ ev == "debate": -> ev_debate }
{ ev == "poll_tight": -> ev_poll_tight }
{ ev == "viral": -> ev_viral }
{ ev == "old_essay": -> ev_old_essay }
{ ev == "star_rally": -> ev_star_rally }
{ ev == "leak": -> ev_leak }
{ ev == "city_quiz": -> ev_city_quiz }
{ ev == "rain_care": -> ev_rain_care }
-> next_week

=== ev_debate ===
【隨機事件:電視辯論登場】兩位候選人隔著講台交鋒,雙方都說對方「答非所問」,觀眾看得津津有味。
~ msg = apply_event("debate")
{msg}
-> next_week

=== ev_poll_tight ===
【隨機事件:民調拉近】報紙頭條寫著差距縮小,記者追著黑熊問:「你怎麼看?」
~ msg = apply_event("poll_tight")
{msg}
-> next_week

=== ev_viral ===
【隨機事件:留言海嘯】一篇貼文一天湧入五十萬則留言,癢流竄過整個網路,連冰箱都在震動。
~ msg = apply_event("viral")
{msg}
-> next_week

=== ev_old_essay ===
【隨機事件:舊文重現】十幾年前黑熊寫的一篇舊文被翻了出來,網友吵成一團,黑熊趕緊出面說明。
~ msg = apply_event("old_essay")
{msg}
-> next_week

=== ev_star_rally ===
【隨機事件:名人站台】一位知名藝人出現在造勢現場,全場尖叫,水滴們忙著拍照。
~ msg = apply_event("star_rally")
{msg}
-> next_week

=== ev_leak ===
【隨機事件:題目外洩風波】傳言辯論題目被提前洩漏,雙方陣營都說是依協議進行,媒體吵了好幾天。
~ msg = apply_event("leak")
{msg}
-> next_week

=== ev_city_quiz ===
【隨機事件:市政大考】記者連環拋出都更、機場、交通的細節問題,黑熊翻著筆記本,一題一題答。
~ msg = apply_event("city_quiz")
{msg}
-> next_week

=== ev_rain_care ===
【隨機事件:雨中關心】下雨天,對手蔣不聽的嗓子有點沙啞,黑熊在廣告時間走過去問候他的身體。
~ msg = apply_event("rain_care")
{msg}
-> next_week

=== next_week ===
~ week = week + 1
-> week_menu

// ---------- 最後一次事件:固定 ----------
=== screw_event ===
【最終事件:鎖螺絲】
最後一週,一個神祕的身影出現在黑熊的競選車旁。
大家都叫他「鎖螺絲」。據說他走到哪裡,哪裡的螺絲就被鎖得緊緊的。
一則傳言傳開了:癢流,其實是被鎖螺絲「鎖」出來的。
黑熊的競選車開始嘎嘎作響,有人說是螺絲鬆了,有人說是被鎖太緊。
不管怎麼回應,這一週都不會輕鬆。
* [幽默帶過,請大家一起笑]
    黑熊拿著扳手上台,說:「來,誰的螺絲鬆了?」台下笑成一片,但也有人皺起眉頭。
    ~ msg = event_choice("joke")
    {msg}
    -> election_night
* [認真拆解這則傳言]
    黑熊一條一條攤開來講,講得很清楚,只是有些人聽到一半就滑走了。
    ~ msg = event_choice("explain")
    {msg}
    -> election_night
* [號召水滴一起鎖螺絲]
    水滴們拿著螺絲起子湧上街頭,場面浩大,卻也有人累了、散了。
    ~ msg = event_choice("rally")
    {msg}
    -> election_night

// ---------- 投票日 ----------
=== election_night ===
投票日到了。黑熊站在競選總部的舞台後面,聽著外頭的人聲。
~ tier = finalize()
~ ahead = was_ahead()
{ ahead == 1:
    開票前,有人說黑熊其實還領先,但電視螢幕上的數字不是這樣說的。
}
開票結果出爐。
{status()}
{ tier == 2: -> end_good }
{ tier == 1: -> end_mid }
-> end_bad

=== end_good ===
蔣不聽贏下了這場選舉,台下的支持者歡聲雷動。
黑熊沒有坐上市長的位子,但當牠走到舞台中央,面前是一片閃閃發亮的人海,全國各地的水滴,把整座城市淹成了一片暖暖的湖。
黑熊向蔣不聽道賀,兩隻動物隔著人群握了握手。
癢流沒有停下來。它流過了選舉,流向下一個春天。
★ 結局:癢流成河(好結局) ★
-> END

=== end_mid ===
蔣不聽連任成功。黑熊沒能當選,但台下的水滴還在,有人在擦眼淚,有人在互相打氣。
一條小溪,也是會流到海裡去的。
★ 結局:水滴成溪(普通結局) ★
-> END

=== end_bad ===
蔣不聽順利連任。開票之夜,競選總部有些冷清,只剩幾滴水滴在角落裡靜靜發亮。
黑熊把熊掌攤開,發現癢流還沒有完全消失,也許下一次,它會流得更遠。
★ 結局:乾涸之前(壞結局) ★
-> END
