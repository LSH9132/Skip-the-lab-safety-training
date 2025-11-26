// 모든 .courseBtn 버튼 선택
const buttons = document.querySelectorAll('.courseBtn[onclick*="OpenContentViewPopAvi"]');

// 각 버튼에서 코드 추출 및 fetch 실행
buttons.forEach(async (button) => {
    const onclickAttr = button.getAttribute('onclick');
    const match = onclickAttr.match(/OpenContentViewPopAvi\((\d+)\)/);
    
    if (match) {
        const programCode = match[1];
        console.log(`Processing code: ${programCode}`);
        
        try {
            const response = await fetch("https://safety.sch.ac.kr/Edu/AviProcessCheck", {
                "credentials": "include",
                "headers": {
                    "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:146.0) Gecko/20100101 Firefox/146.0",
                    "Accept": "*/*",
                    "Accept-Language": "en-US,en;q=0.5",
                    "Sec-GPC": "1",
                    "Sec-Fetch-Dest": "empty",
                    "Sec-Fetch-Mode": "no-cors",
                    "Sec-Fetch-Site": "same-origin",
                    "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
                    "X-Requested-With": "XMLHttpRequest",
                    "Priority": "u=4",
                    "Pragma": "no-cache",
                    "Cache-Control": "no-cache"
                },
                "referrer": `https://safety.sch.ac.kr/Edu/ContentsViewPopAvi?scheduleMemberProgressNo=${programCode}`,
                "body": `scheduleMemberProgressNo=${programCode}&currentTime=0&isEnd=true`,
                "method": "POST",
                "mode": "cors"
            });
            
            console.log(`✓ Success for ${programCode}:`, response.status);
        } catch (error) {
            console.error(`✗ Failed for ${programCode}:`, error);
        }
    }
});

console.log(`Total buttons found: ${buttons.length}`);
