 function submit() {
            let startFrom = document.querySelector('#startFrom').value;
            let multiplyBy = document.querySelector('#multiplyBy').value;
            let endTill =  document.querySelector('#endTill').value;

            document.getElementById('table').innerHTML = '';
            for(let i=startFrom; i<=endTill; i++){
                document.getElementById('table').innerHTML += '<div class="table-row">'+ i +' X '+ multiplyBy +' = '+ (i*multiplyBy) +'</div>';
            }

            document.getElementById('tableBox').style.display = 'none';
            document.getElementById('resulBox').style.display = 'block';
        }