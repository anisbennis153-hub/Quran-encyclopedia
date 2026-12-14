#!/usr/bin/env bash
# رفع المشروع إلى GitHub — عدّل SUSER ثم شغّل: bash push.sh
set -e
SUSER="${1:?استعمل: bash push.sh اسم_حسابك [اسم_المستودع]}"
REPO="${2:-mushaf}"
git init -b main 2>/dev/null || true
git add .
git commit -m "المصحف الشريف: تفاسير + موسوعة حديث (البخاري، مسلم، الأربعون، منهاج المسلم، السيرة)" || true
git remote remove origin 2>/dev/null || true
git remote add origin "https://github.com/$SUSER/$REPO.git"
git push -u origin main
echo
echo "تمّ. الآن: Settings → Pages → Source = GitHub Actions"
echo "الرابط: https://$SUSER.github.io/$REPO/"
