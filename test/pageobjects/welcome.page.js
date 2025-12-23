import { $ } from '@wdio/globals'

class WelcomePage {
    get buttonGoToCheckout () {
        return $('android=new UiSelector().description("GO TO CHECKOUT")')
    }

    async goToCheckout() {
        await this.buttonGoToCheckout.click()
    }
}

export default new WelcomePage();
