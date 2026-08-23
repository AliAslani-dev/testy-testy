import { Box } from '@mui/material';
import { Intro } from './intro';
import { Process } from './process';
import { ImportantQuestions } from './faq';
import WholesalersSignup from '@/components/wholesalers/components/signup';
import { howWorksStyles } from './howWorks.styles';

export default function How() {
  return (
    <Box component="article" sx={howWorksStyles.container}>
      <Box component="section" aria-label="معرفی" sx={howWorksStyles.introSection}>
        <Intro />
      </Box>

      <Box component="section" aria-label="بارگذاری" sx={howWorksStyles.uploadSection}>
        <Process />
      </Box>

      <Box component="section" aria-label="سوالات مهم" sx={howWorksStyles.faqSection}>
        <ImportantQuestions />
      </Box>

      <Box id="signup" sx={howWorksStyles.signupSection}>
        <WholesalersSignup />
      </Box>
    </Box>
  );
}
