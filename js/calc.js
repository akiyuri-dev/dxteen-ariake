function calc() { 
    
    var All = 0;

    var stars = document.getElementsByClassName('form-control');
    
    var Allnum = 0;
    for(let i = 0; i < stars.length; i++){
        Allnum += Number(stars[i].value);
    }

    var uchiwa = document.getElementsByName('uchiwa');
    for(let i = 0; i < uchiwa.length; i++){
        var a = Number(uchiwa[i].value);
        All += 1100*a;
    }

    var akusuta = document.getElementsByName('akusuta');
    for(let i = 0; i < akusuta.length; i++){
        var a = Number(akusuta[i].value);
        All += 1100*a;
    }

    var toreka = document.getElementsByName('toreka');
    for(let i = 0; i < toreka.length; i++){
        var a = Number(toreka[i].value);
        All += 1100*a;
    }

    var band = document.getElementsByName('band');
    for(let i = 0; i < band.length; i++){
        var a = Number(band[i].value);
        All += 770*a;
    }

    var tshirts = document.getElementsByName('tshirts');
    for(let i = 0; i < tshirts.length; i++){
        var a = Number(tshirts[i].value);
        All += 5500*a;
    }

    var sweat = document.getElementsByName('sweat');
    for(let i = 0; i < sweat.length; i++){
        var a = Number(sweat[i].value);
        All += 7700*a;
    }

    var charmpoach = document.getElementsByName('charmpoach');
    for(let i = 0; i < charmpoach.length; i++){
        var a = Number(charmpoach[i].value);
        All += 1900*a;
    }

    var cap = document.getElementsByName('cap');
    for(let i = 0; i < cap.length; i++){
        var a = Number(cap[i].value);
        All += 4700*a;
    }

    var bag = document.getElementsByName('bag');
    for(let i = 0; i < bag.length; i++){
        var a = Number(bag[i].value);
        All += 2200*a;
    }

    var tawol = document.getElementsByName('tawol');
    for(let i = 0; i < tawol.length; i++){
        var a = Number(tawol[i].value);
        All += 2500*a;
    }

    var strap = document.getElementsByName('strap');
    for(let i = 0; i < strap.length; i++){
        var a = Number(strap[i].value);
        All += 1800*a;
    }

    var holder = document.getElementsByName('holder');
    for(let i = 0; i < holder.length; i++){
        var a = Number(holder[i].value);
        All += 1500*a;
    }

    var bousai = document.getElementsByName('bousai');
    for(let i = 0; i < bousai.length; i++){
        var a = Number(bousai[i].value);
        All += 7000*a;
    }

    var penlight = document.getElementsByName('penlight');
    for(let i = 0; i < penlight.length; i++){
        var a = Number(penlight[i].value);
        All += 6600*a;
    }

    var ct = document.getElementsByName('ct');
    for(let i = 0; i < ct.length; i++){
        var a = Number(ct[i].value);
        All += 550*a;
    }

    var seven = Math.floor(All/7000);
    
    document.getElementById("result-erea").innerHTML = "<h3 class='text-white'>合計" + Allnum + "点</h3>" + "<h3 class='text-white'>" + All + "円</h3>" + "<h3 class='text-white'>7000円トレカ" + seven + "枚</h3>";
    document.getElementById("result").innerHTML = "<h3 class='dxtn'>合計" + Allnum + "点</h3>" + "<h3 class='dxtn'>" + All + "円</h3>" + "<h5 class='text-danger'>7000円トレカ</h5><h3 class='text-danger'>" + seven + "枚</h3>";
}

function capture() {
    var stars = document.getElementsByClassName('form-control');
    for(let i = 0; i < stars.length; i++){
        if(Number(stars[i].value) == 0){
            document.getElementsByClassName('liner')[i].style.display = "none";
        }
    }
    var pieces = document.getElementsByClassName('piece');
    for(let i = 0; i < pieces.length; i++){
        let children = pieces[i].children;
        let none_count = 0;
        for(let j = 0; j < children.length; j++){
            if(children[j].style.display != "none"){
                none_count++;
            }
        }
        if(none_count == 1){
            pieces[i].style.display = "none";
        }
    }
    html2canvas(document.querySelector("#capture")).then(canvas => {
        //document.body.appendChild(canvas)
        document.getElementById("sshot").style.display = "none";
        document.getElementById("imgmk").style.display = "none";
        document.getElementById("result").style.display = "none";
        var imgData = canvas.toDataURL();
        document.getElementById("sshot").style.display = "block";
        document.getElementById("imgmk").style.display = "block";
        document.getElementById("result").style.display = "block";
        document.getElementById("sshot").href = imgData;
        document.getElementById("imgmk").innerHTML = "画像を再作成";
        for(let i = 0; i < pieces.length; i++){
            pieces[i].style.display = "block";
        }
        for(let i = 0; i < stars.length; i++){
            document.getElementsByClassName('liner')[i].style.display = "block";
        }
    });
}

function plus(i) {
    var num_texts = document.getElementsByClassName('num_hold');
    var num_input = document.getElementsByClassName('form-control');
    // alert(num_input[i].value);
    var num = Number(num_input[i].value);
    num_texts[i].innerHTML = num + 1;
    num_input[i].value = num + 1;
    calc();
}

function minus(i) {
    var num_texts = document.getElementsByClassName('num_hold');
    var num_input = document.getElementsByClassName('form-control');
    // alert(num_input[i].value);
    var num = Number(num_input[i].value);
    if (num == 0) {
        return;
    }
    num_texts[i].innerHTML = num - 1;
    num_input[i].value = num - 1;
    calc();
}