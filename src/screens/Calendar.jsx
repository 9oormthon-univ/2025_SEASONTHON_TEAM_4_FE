import { Box, Typography } from '@mui/material';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { PickersDay } from '@mui/x-date-pickers/PickersDay';
import dayjs from 'dayjs';
import 'dayjs/locale/ko';
import * as React from 'react';

dayjs.locale('ko');

export default function Calendar() {
  const [value] = React.useState(dayjs());

  // 현재 월 기준으로 샘플 데이터 생성 (날짜와 숫자 값)
  const currentMonth = dayjs().format('YYYY-MM');
  const markedDates = {
    [`${currentMonth}-05`]: { color: 'red', value: 150 },
    [`${currentMonth}-10`]: { color: 'green', value: 85 },
    [`${currentMonth}-11`]: { color: 'green', value: 85 },
    [`${currentMonth}-15`]: { color: 'red', value: 190 },
    [`${currentMonth}-20`]: { color: 'green', value: 120 },
    [`${currentMonth}-25`]: { color: 'red', value: 75 },
    [`${currentMonth}-12`]: { color: 'green', value: 165 },
    [`${currentMonth}-18`]: { color: 'red', value: 95 },
  };

  // 커스텀 날짜 렌더링 함수
  const CustomDay = (props) => {
    const { day, ...other } = props;
    
    // day를 dayjs 객체로 변환
    const dayObj = dayjs(day);
    const dateString = dayObj.format('YYYY-MM-DD');
    const dateData = markedDates[dateString];

    // 해당 날짜가 마킹된 날짜인지 확인
    const isMarked = !!dateData;

    if (isMarked) {
      // 마킹된 날짜는 커스텀 원통 모양으로 렌더링
      const backgroundColor = dateData.color === 'red' ? '#F66D56' : '#00BBA9';
      
      return (
        <Box
          sx={{
            marginX: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            width: 28,
            height: 48,
            backgroundColor: backgroundColor,
            borderRadius: '14px', // 원통 모양
            color: 'white',
            cursor: 'default',
            position: 'relative',
            boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
            pointerEvents: 'none', // 모든 마우스 이벤트 비활성화
          }}
        >
          {/* 날짜 */}
          <Typography 
            variant="body2" 
            sx={{ 
              fontSize: '14px', 
              fontWeight: 'bold',
              lineHeight: 1,
              mb: 0.5
            }}
          >
            {dayObj.date()}
          </Typography>
          
          {/* 숫자 값 */}
          <Typography 
            variant="caption" 
            sx={{ 
              fontSize: '10px',
              lineHeight: 1,
              opacity: 0.9
            }}
          >
            {dateData.value}
          </Typography>
        </Box>
      );
    }

    // 마킹되지 않은 날짜는 기본 스타일
    return (
      <PickersDay
        {...other}
        day={day}
        sx={{
          '&:hover': {
            backgroundColor: 'transparent',
          },
          '&.Mui-selected': {
            backgroundColor: 'transparent',
            color: 'inherit',
          },
          '&.Mui-selected:hover': {
            backgroundColor: 'transparent',
          },
          '&:focus': {
            backgroundColor: 'transparent',
          },
          cursor: 'default',
          pointerEvents: 'none', // 모든 마우스 이벤트 비활성화
        }}
      />
    );
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="ko">
      <Box sx={{ width: 'fit-content' }}>
        <DateCalendar
          value={value}
          onChange={() => {}} // 날짜 변경 비활성화
          readOnly={true} // 읽기 전용 모드
          views={['day']}
          showDaysOutsideCurrentMonth={false}
          fixedWeekNumber={6}
          slots={{
            day: CustomDay,
          }}
          sx={{
            '& .MuiPickersCalendarHeader-root': {
              display: 'none', // 전체 헤더 숨기기
            },
            '& .MuiDayCalendar-header': {
              display: 'flex',
              justifyContent: 'space-between',
              margin: 0,
              '& .MuiTypography-root': {
                width: '40px !important', // 요일 헤더도 동일한 너비
                minWidth: '40px',
                maxWidth: '40px',
                textAlign: 'center',
                fontSize: '14px',
                fontWeight: 'bold',
              }
            },
            '& .MuiPickersDay-root': {
              '&:focus': {
                backgroundColor: 'transparent', // 포커스 효과 제거
              },
            },
            '& .MuiDayCalendar-weekContainer': {
              height: '60px', // 모든 주(row)의 높이를 고정
              alignItems: 'center', // 세로 중앙 정렬
              margin: 0,
              display: 'flex',
              justifyContent: 'space-between', // 균등 분배
            },
            '& .MuiDayCalendar-slideTransition': {
              minHeight: '360px', // 전체 캘린더 높이 고정 (6주 * 60px)
            },
            '& .MuiPickersDay-root, & .MuiPickersDay-root > *': {
              width: '40px !important', // 모든 날짜 셀 너비 고정
              minWidth: '40px',
              maxWidth: '40px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }
          }}
        />
      </Box>
    </LocalizationProvider>
  );
}
