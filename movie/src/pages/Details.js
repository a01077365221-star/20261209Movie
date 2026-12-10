import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';

function Details() {
    const { id } = useParams(); //파라미터값 가져오기
    const [movie, setMovie] = useState(null); //상태변수 초기값 설정
    const navigate = useNavigate(); //주소 감지

    //비동기방식으로 데이터 로딩하기
    useEffect(() => {
        const getMovie = async () => {
            try {
                // 이전 페이지에서 전달받은 id값을 json주소 뒤에 매개변수로 넣어서 해당 영화정보만 가져옵니다.
                const res = await fetch(
                    `https://movies-api.accel.li/api/v2/movie_details.json?movie_id=${id}`
                );
                const json = await res.json(); //json데이터로 저장
                setMovie(json.data.movie);

                console.log(json.data.movie);
            } catch (error) {
                console.log(error);
            }
        };
        getMovie(); //컴포넌트 생성시 한번만 함수 실행합니다.
    }, [id]); //해당 id값만 불러옴.

    if(!movie){
        return <div className='loading_bar'>
            <img
            src={`${process.env.PUBLIC_URL}/images/bx_loader.gif`} alt='로딩중' 
            // 영화목록 출력하기
            />
        </div>
    }

    return (
        <>
        <div className='movie_detail'>
            {/* 해당 {id}값 출력하기 */}

            <h3>🪻🌈🌼영화 상세페이지 🌼🌈🪻 </h3>
            <dl className='movie_con'>
                <dd><img src={movie.large_cover_image} alt={movie.title}/></dd>
                <dt>제목:</dt>
                <dd>🎬{movie.title}</dd>
                <dt>개봉년도:</dt>
                <dd>🗓️{movie.year}</dd>
                <dt>장르 : 💡</dt>
                <dd>{movie.genres?.join(', ')}</dd>
                <dt>줄거리 : </dt>
                <dd>📃{movie.description_intro.slice(0, 360)}...</dd>
                <dt>상영시간 : </dt>
                <dd>⏳{movie.runtime}분</dd>
                <dt>평점 :</dt>
                <dd>⭐{movie.rating}점</dd>
            </dl>

            <button className='back_button'
            onClick={()=>navigate(-1)}>
                이전페이지

            </button>
        </div>
       
           
        </>
    );
}

export default Details;