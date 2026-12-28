// レオン編・第二幕と後日談。初回の交渉のルールや結末を変えず、その結果から続く。
// 物語の内容はここに集め、別の客の章は別ファイルで作れるようにする。
const LEON_STORY = (() => {
  const returns = {
    job: { line: '雇ってくれるって話、妹は大喜びだったよ。でも、協会に届け出たら「魔王の側につくのか」って。勇者手当は打ち切るそうだ。', note: '城で働く約束はある。勇者としての登録と、毎月の手当が問題になった。', warmth: 2 },
    show: { line: 'あの一騎打ち、村でずいぶん評判になった。……でも、見物人の一人が「あれは芝居だ」って協会に話したんだ。', note: '芝居の一騎打ちは本物の討伐の証としては認められなかった。', warmth: 1 },
    meet: { line: '魔王の手は本当にあったかかった。けど、協会は「握手は戦いじゃない」ってさ。証は受け取ってもらえなかった。', note: '魔王と会った証拠はあるが、協会のいう「討伐」には当たらなかった。', warmth: 2 },
    cert: { line: '書状、ちゃんと持っていったよ。「本人が書いたか確認できない」って返された。……あんたが悪いわけじゃない。', note: '書状だけでは勇者協会の条件を満たせなかった。', warmth: 2 },
    fight: { line: 'この間は、すまなかった。……鎧は返したよ。勇者手当も、もう出ない。俺、何のために魔王を倒しに来たんだろうな。', note: '敗北で手当を失い、借りた鎧も返した。', warmth: 0 },
    storm: { line: '……あの時は、怒鳴って悪かった。剣を抜いても暮らしは変わらなかった。もう少し、話を聞いてもらえないか。', note: '争いのあと手当が止まり、協会は別の勇者の派遣を検討している。', warmth: 0 },
    sad: { line: '帰ったら妹に、どうだったって聞かれてさ。何も言えなかった。……今日は戦いに来たんじゃない。相談があるんだ。', note: '証を持ち帰れず、家族の暮らしに見通しが立っていない。', warmth: 0 },
  };

  const cast = (t = 'neutral', l = 'neutral') => [['toto', { expr: t }], ['leon', { expr: l }]];
  const leon = (text, expr = 'neutral') => ({ cast: cast('neutral', expr), speaker: '勇者レオン', text });
  const toto = (text, expr = 'neutral') => ({ cast: cast(expr, 'neutral'), speaker: 'トト（あなた）', text });
  const choice = (text, options) => ({ ...leon(text, 'worried'), options });
  const opt = (value, label) => ({ value, label });

  const ENDINGS = {
    stage: {
      title: '勇者と呼ばれる仕事',
      text: 'レオンは城で勇者役として正式に働き始めた。公演は芝居と明記され、給金と帰省の日を契約に書いた。勇者手当に頼らず、家族への仕送りを続けられるようになった。',
      beats: [
        leon('給金と帰る日を、書いてくれるのか。……じゃあ、剣の練習にも身が入るな。', 'joy'),
        { bg: 'hall', caption: 'ひと月後', cast: [['garza2', { expr: 'calm' }], ['toto', { expr: 'smile' }, 'small']], speaker: '魔王ガルザ様', text: '「本日の公演・勇者レオン対魔王（役）」か。\nわしが寝ている間に稼ぐとは、よい仕組みじゃ。' },
        { bg: 'fire', cast: [['leon', { expr: 'proud' }]], speaker: '', text: '公演の日。最前列に、レオンの妹がいた。兄が転ぶたびに、誰より大きな声で笑った。' },
        leon('……見ろよ、妹からだ。「おにいちゃん、かっこよかった！」だって。', 'joy'),
      ],
    },
    courier: {
      title: '帰る道が仕事になった',
      text: 'レオンは城と北の村を結ぶ使いの仕事を始めた。初月の仕事量と報酬を決め、無理に戦う必要のない荷物を届けた。稼ぎは小さくても、週に一度は家族と食卓を囲める。',
      beats: [
        leon('あの道なら、雪になる前の近道も知ってる。……そんなこと、仕事になるんだな。', 'surprised'),
        { bg: 'gate', caption: 'ひと月後', cast: [['leon', { expr: 'smile' }]], speaker: '', text: '使いのレオンが、村から城へ荷を運ぶ。剣のかわりに、小さな届け物の袋を抱えていた。' },
        leon('今週も家に帰れるんだ。妹が、俺の届けた小麦粉でパンを焼くってさ。', 'joy'),
        { bg: 'hall', cast: cast('smile', 'smile'), speaker: 'トト（あなた）', text: '（帰るたびに誰かに喜ばれる。レオンにとって、それが仕事になったんだ）' },
      ],
    },
    independent: {
      title: '名前は、自分で決める',
      text: '勇者手当は戻らなかった。レオンは協会の登録を自分で外し、村に帰った。しばらく暮らしは楽にならなかったが、母と妹に事情を話し、村で日雇いの仕事を始めた。',
      beats: [
        leon('……名前のために来たわけじゃなかったんだ。手当はなくなるけど、もう一度、家で話してみるよ。', 'sad'),
        { bg: 'gate', caption: 'ひと月後', cast: [['toto', { expr: 'neutral' }]], speaker: '', text: 'レオンから手紙が届いた。村の納屋を直す仕事が見つかったという。給金は少ないが、今度は家族と話して決めたそうだ。' },
        { cast: [['toto', { expr: 'smile' }]], speaker: 'レオンの手紙', text: '妹に「もう勇者じゃない」と言ったら、「おにいちゃんはおにいちゃんでしょ」って。\n……あんたにも、ちゃんと礼を言っておきたくて。ありがとう。' },
        toto('（すべてを解決できたわけじゃない。でも、今度はレオンが、自分で帰る道を選んだ）', 'worry'),
      ],
    },
  };

  async function play(first, scene) {
    const r = returns[first];
    if (!r) throw new Error('Unknown Leon outcome: ' + first);
    const show = (beats) => scene(beats, { painted: true });
    const context = { warmth: r.warmth, focus: null, path: null, insights: [] };
    const opening = await show([
      { bg: 'hall', beat: 10, caption: '第二幕　帰ってきた勇者', cast: [['toto', { expr: 'neutral' }]], speaker: '', text: '七日後。布の下の呼び鈴が、また鳴った。帳面では、とっくに「応対済」のはずだった。' },
      { cast: cast('sweat', 'worried'), speaker: '勇者レオン', text: '……俺だ。レオンだ。もう一度、話をしてもいいか？' },
      leon(r.line, 'worried'),
      leon('明日が協会の名簿の締め日だ。名前だけ残したって、次の食費にはならない。今度は何とかしないと。', 'worried'),
      { ...toto('（前の話は、城の門を出たところで終わったと思っていた。でもレオンの生活は、その先も続いていた）', 'worry') },
      choice('勇者手当がなくなれば、来月の食費も怪しい。……今度は、どうしたらいいんだ。', [
        opt('listen', '「帰ってから、何があったの？」'),
        opt('defend', '「前の約束は、間違ってなかったと思うよ」'),
        opt('solve', '「じゃあ、別の証を用意してみる？」'),
      ]),
    ]);
    if (opening === 'listen') {
      context.warmth++;
      context.insights.push('帰った後の出来事まで聞くと、相手の問題が見え直した。');
      await show([leon('母さんは、俺が無事ならいいって言った。……でも、鍋にはほとんど何も入ってなかった。', 'sad')]);
    } else if (opening === 'defend') {
      await show([leon('ああ、怒ってるのはあんたじゃない。……でも、今日欲しいのは、前の話が正しかったってことじゃないんだ。', 'worried')]);
    } else {
      context.warmth--;
      await show([leon('また証を持っていって、また駄目だったら？ 今度はもう貸し鎧の代金だって払えない。', 'angry')]);
    }
    await show([
      { bg: 'hall', beat: 11, caption: '持ち帰れなかったもの', cast: cast('neutral', 'sad'), speaker: '勇者レオン', text: '妹から手紙が来てな。ほら。' },
      { cast: cast('worry', 'sad'), speaker: '妹の手紙', text: 'おにいちゃんへ。\n魔王、とってもこわかった？ パンはおかあさんと半分にしたよ。つぎは、おにいちゃんもいっしょに食べようね。' },
      leon('……勇者になったら、家族を守れると思ってた。守れるどころか、俺が帰るのを待って、あいつらは食べるのを我慢してたんだ。', 'cry'),
      leon('もういい。剣でも売って帰る。話を聞いてくれて、ありがとうな。', 'sad'),
      { bg: 'gate', cast: [['leon', { expr: 'sad' }]], speaker: '', text: 'レオンは席を立った。まるで最初のときと同じように、城の門へ向かう。' },
    ]);
    await show([
      { bg: 'hall', beat: 12, cast: [['toto', { expr: 'worry' }]], speaker: 'トト（あなた）', text: '（帳面の「応対済」って、何だったんだろう。あの人が門の外で困っていても、ぼくは今日の仕事が終わったと思っていた）' },
      { cast: [['toto', { expr: 'worry' }]], speaker: 'トト（あなた）', text: '（また同じように帰ってもらえば、魔王様は起きない。……でも、それは本当に交渉係の仕事なのかな）' },
      { cast: [['toto', { expr: 'resolve' }]], speaker: 'トト（あなた）', text: '（妹さんの手紙には、魔王を倒してなんて、一言も書いてなかった）' },
    ]);
    const focus = await show([
      { bg: 'gate', beat: 13, cast: cast('resolve', 'surprised'), speaker: 'トト（あなた）', text: 'レオン、待って！ もう別の証を考えるのはやめよう。君が本当に守りたいものを、一緒に考えさせて。ぼくも、できない約束はしないから。' },
      choice('俺は勇者だから、家族を守らないといけない。……そう思ってたんだけどな。', [
        opt('home', '「家族と、一緒に暮らせることが大切なのかな」'),
        opt('name', '「妹に、誇れるお兄ちゃんでいたいんだね」'),
        opt('money', '「まずは、毎月いくら必要なのか考えよう」'),
      ]),
    ]);
    context.focus = focus;
    if (focus === 'home') {
      context.warmth++; context.insights.push('仕送りだけでなく、家に帰る時間も大切な条件だった。');
      await show([leon('……ああ。三日も歩いてここまで来て、家には一日しかいられなくて。俺、何を守ってるんだろう。', 'sad')]);
    } else if (focus === 'name') {
      context.warmth++; context.insights.push('勇者という肩書きの奥には、妹への誇りがあった。');
      await show([leon('そうなんだよ。……妹の前では、ちゃんとした兄貴でいたくてさ。', 'smile')]);
    } else {
      context.insights.push('必要な給金を確かめると、続けられる提案を考えられた。');
      await show([leon('うん。毎月、家族三人の食べ物と薪が買えればいい。それに、借りた鎧の返済だ。', 'neutral')]);
    }
    // 取引の条件を魔王に確かめる。眠りを守るというトト自身の利害も残す。
    await show([
      { bg: 'hall', beat: 14, caption: '魔王様に相談', cast: [['garza2', { expr: 'sleepy' }], ['toto', { expr: 'worry' }, 'small']], speaker: '魔王ガルザ様', text: 'またあの勇者か……。戦いはせんぞ。だが、芝居は見物人が喜ぶし、北の村への荷物には使いが要る。' },
      { cast: [['garza2', { expr: 'calm' }], ['toto', { expr: 'resolve' }, 'small']], speaker: '魔王ガルザ様', text: '働いた者には給金を出す。できることを本人と決めてこい。ただし、芝居なら芝居と書け。面倒な嘘はごめんじゃ。' },
    ]);
    const proposal = await show([
      { bg: 'hall', caption: 'もう一つの交渉', cast: cast('resolve', 'worried'), speaker: 'トト（あなた）', text: '戦いも、勇者だと証明することも抜きにして。城にとっても、君の家族にとっても、続けられる約束を考えたい。' },
      choice('……俺に、何ができるんだろう。', [
        opt('stage', '城で勇者役をする。給金と帰省日を決め、芝居だと公表する。'),
        opt('courier', '村への使いをする。知っている道を生かし、仕事量と報酬を決める。'),
        opt('independent', '城との取引はせず、自分で村に帰って家族と相談する。'),
      ]),
    ]);
    context.path = proposal;
    if (proposal === 'stage') {
      const confirm = await show([
        { bg: 'hall', cast: cast('neutral', 'worried'), speaker: '勇者レオン', text: focus === 'home' ? 'でも、城で働いたら、家はまた遠くなる。毎週帰れるのかな。' : '勇者役……。妹に、芝居だって言っていいのかな。' },
        choice('給金が出るならありがたい。でも、今度こそ続けられる約束にしたい。', [
          opt('terms', '「帰省日と給金も、契約に書こう。妹にも本当のことを話せるね」'),
          opt('push', '「ひとまず雇われてみよう。細かい条件は後で考えよう」'),
        ]),
      ]);
      if (confirm === 'terms') {
        context.insights.push('仕事の名前だけでなく、給金・休み・正直さまで合意に入れた。');
      } else {
        await show([leon('前みたいに、後から困るのは嫌なんだ。……今日は約束せず、村で話してくるよ。', 'sad')]);
        context.path = 'independent';
      }
    } else if (proposal === 'courier') {
      const confirm = await show([
        { bg: 'hall', cast: cast('neutral', 'surprised'), speaker: '勇者レオン', text: '道なら知ってる。けど初めは荷物が少ないかもしれないし、危険な荷物は運べないぞ。' },
        choice('俺にできる仕事なら、やってみたい。どんな約束にする？', [
          opt('terms', '「まず一か月。安全な荷物と最低限の報酬を決め、無理なら見直そう」'),
          opt('push', '「とにかく何でも運べば、きっとうまくいくよ」'),
        ]),
      ]);
      if (confirm === 'terms') {
        context.insights.push('できることとできないことを先に出し合い、試せる仕事にした。');
      } else {
        await show([leon('……もう、できないことをできるって言うのはやめるよ。村で別の仕事を探す。', 'neutral')]);
        context.path = 'independent';
      }
    } else {
      await show([toto('「君が自分で決めることだよ。もし城に手を貸せることがあれば、また話そう」', 'neutral')]);
    }
    // それまでの態度はレオンの最後の一言に反映する。最後の選択で和解の余地も残す。
    await show([{ bg: 'gate', cast: cast('smile', context.warmth >= 2 ? 'smile' : 'neutral'), speaker: '勇者レオン',
      text: context.warmth >= 3 ? '最初から話を聞いてくれて、ありがとう。もう、無理に強いふりはしなくていい気がする。'
        : context.warmth >= 1 ? '今度は、妹に何を話すか考えて帰れるよ。ありがとう。'
        : '……まだ、すぐには礼を言えない。でも、今日は自分で帰るって決めたんだ。' }]);
    const end = ENDINGS[context.path];
    await show(end.beats);
    await show([
      { bg: 'hall', beat: 15, caption: '魔王城の昼さがり', cast: [['garza2', { expr: 'asleep' }], ['toto', { expr: 'smile' }, 'small']], speaker: 'トト（あなた）',
        text: '魔王様は、今日も昼寝をしている。\nトトは帳面の「応対済」を消し、「レオン様　自分で帰る道を選んだ」と書いた。' },
      { cast: [['toto', { expr: 'smile' }]], speaker: 'トト（あなた）', text: '机の呼び鈴から、布を外した。もう、音が鳴るのは怖くない。\nおかえりください、勇者様。……今度は、あなた自身の家へ。' },
      { bg: 'gate', caption: 'レオン編　完', cast: [], speaker: '', text: '勇者の物語は、戦うことだけで終わらなくてもいい。' },
    ]);
    return { title: end.title, text: end.text, note: r.note, insights: context.insights, path: context.path };
  }
  return { play, returns, ENDINGS };
})();
