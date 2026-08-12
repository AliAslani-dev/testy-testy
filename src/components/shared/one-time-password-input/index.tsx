import { persianToEnglishNumber } from '@/utils';
import { Box, TextField, styled } from '@mui/material';
import React, {
  useRef,
  useState,
  ChangeEvent,
  KeyboardEvent,
  ClipboardEvent,
  useEffect,
  forwardRef,
  useImperativeHandle,
} from 'react';

const StyledTextField = styled(TextField)(({ theme }) => ({
  '& .MuiInputBase-root': {
    borderRadius: '12px',
    backgroundColor: '#fff',
    border: '1px solid #e0e0e0',
    transition: 'all 0.2s ease-in-out',
    '&.Mui-focused': {
      borderColor: '#B8860B',
      boxShadow: '0 0 0 4px rgba(184, 134, 11, 0.1)',
    },
    '&:hover': {
      borderColor: '#B8860B',
    },
  },
  '& .MuiOutlinedInput-notchedOutline': {
    border: 'none',
  },
  '& input': {
    textAlign: 'center',
    fontSize: '20px',
    fontWeight: 700,
    padding: '12px 0',
    width: '48px',
    height: '24px',
    color: '#333',
  },
}));

interface OTPInputProps {
  value?: string[];
  onChange?: (otp: string[]) => void;
}

export interface OTPInputHandle {
  focusFirstInput: () => void;
}

const OTPInput = forwardRef<OTPInputHandle, OTPInputProps>(
  ({ value = ['', '', '', ''], onChange }, ref) => {
    const [otp, setOtp] = useState<string[]>(value);
    const inputsRef = useRef<HTMLInputElement[]>([]);

    useImperativeHandle(ref, () => ({
      focusFirstInput: () => {
        inputsRef.current[0]?.focus();
      },
    }));

    useEffect(() => {
      if (JSON.stringify(value) !== JSON.stringify(otp)) {
        setOtp(value);
      }
    }, [value, otp]);

    const handleChange = (e: ChangeEvent<HTMLInputElement>, index: number) => {
      const raw = e.target.value;
      const converted = persianToEnglishNumber(raw).replace(/\D/g, '');

      if (converted.length > 1) {
        const newOtp = [...otp];
        const chars = converted.split('').slice(0, 4);

        for (let i = 0; i < chars.length; i++) {
          newOtp[i] = chars[i];
        }

        setOtp(newOtp);
        if (onChange) onChange(newOtp);

        const focusIndex = Math.min(chars.length - 1, 3);
        inputsRef.current[focusIndex]?.focus();
        return;
      }

      const newChar = converted.length > 0 ? converted.slice(-1) : '';

      const newOtp = [...otp];
      newOtp[index] = newChar;
      setOtp(newOtp);

      if (onChange) onChange(newOtp);

      if (newChar && index < inputsRef.current.length - 1) {
        inputsRef.current[index + 1]?.focus();
      }
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
      if (e.key === 'Backspace' && otp[index] === '') {
        if (index > 0) inputsRef.current[index - 1]?.focus();
      } else if (e.key === 'ArrowLeft' && index > 0) {
        inputsRef.current[index - 1]?.focus();
      } else if (e.key === 'ArrowRight' && index < inputsRef.current.length - 1) {
        inputsRef.current[index + 1]?.focus();
      }
    };

    const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
      const pasteRaw = e.clipboardData.getData('text');
      const paste = persianToEnglishNumber(pasteRaw).replace(/\D/g, '').slice(0, 4);
      const pasteArray = paste.split('');

      const newOtp = [...otp];
      for (let i = 0; i < pasteArray.length; i++) {
        newOtp[i] = pasteArray[i];
      }

      setOtp(newOtp);
      const focusIndex = Math.min(pasteArray.length - 1, 3);
      inputsRef.current[focusIndex]?.focus();
      if (onChange) onChange(newOtp);
    };

    return (
      <Box sx={{ alignSelf: 'center', display: 'flex', gap: 1.5, direction: 'ltr' }}>
        {otp.map((val, index) => (
          <StyledTextField
            key={index}
            value={val}
            inputRef={(input) => (inputsRef.current[index] = input)}
            onChange={(e) => handleChange(e as ChangeEvent<HTMLInputElement>, index)}
            onPaste={(e) => handlePaste(e as ClipboardEvent<HTMLInputElement>)}
            onKeyDown={(e) => handleKeyDown(e as KeyboardEvent<HTMLInputElement>, index)}
            inputProps={{
              maxLength: 4,
              inputMode: 'numeric',
              autoComplete: 'one-time-code',
            }}
          />
        ))}
      </Box>
    );
  },
);

OTPInput.displayName = 'OTPInput';
export default OTPInput;
